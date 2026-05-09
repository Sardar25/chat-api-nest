import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SuccessResponse } from 'src/common/dtos/success-response.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';
import { LoginDto } from './dto/login.dto';
import { randomBytes } from 'crypto';
import { plainToInstance } from 'class-transformer';
import { UserDetailDto } from 'src/user/dto/user-detail.dto';

@Injectable()
export class AuthService {
  constructor(
    readonly userService: UserService,
    private jwtService: JwtService,
  ) {}

  async createUser(createUserDto: CreateUserDto) {
    let hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    await this.userService.create({
      ...createUserDto,
      password: hashedPassword,
    });
    return SuccessResponse.empty('User Created Successfully');
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Invalid Email or Password');
    }
    const { accessToken, refreshTokenHashed, refreshTokenPlain } =
      await this.generateTokens(user);
    user.refreshToken = refreshTokenHashed;
    user.refreshTokenExpiry = new Date(Date.now() + 60 * 60 * 24 * 7);
    await this.userService.saveUser(user);
    return SuccessResponse.withData({
      accessToken,
      refreshToken: refreshTokenPlain,
      user: plainToInstance(UserDetailDto, user, {
        excludeExtraneousValues: true,
      }),
    });
  }

  async refreshToken(authorization: string, refreshToken: string) {
    const token = authorization?.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException();
    }
    const decoded = this.jwtService.verify(token, {
      ignoreExpiration: true,
    });

    const user = await this.userService.findById(decoded.sub);
    if (!user || !user.refreshToken || !user.refreshTokenExpiry) {
      throw new UnauthorizedException();
    }
    if (user.refreshTokenExpiry.getTime() < Date.now()) {
      throw new UnauthorizedException();
    }
    const isValidToken = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isValidToken) {
      throw new UnauthorizedException();
    }
    const newTokens = await this.generateTokens(user);
    user.refreshToken = newTokens.refreshTokenHashed;
    await this.userService.saveUser(user);
    return SuccessResponse.withData({
      refreshToken: newTokens.refreshTokenPlain,
      accessToken: newTokens.accessToken,
    });
  }

  async getCurrentUser(userId: string) {
    const user = await this.userService.findById(userId);
    if (!user) {
      throw new UnauthorizedException();
    }

    return SuccessResponse.withData(
      plainToInstance(UserDetailDto, user, {
        excludeExtraneousValues: true,
      }),
    );
  }

  private async generateTokens(payload) {
    const accessToken = this.jwtService.sign({
      sub: payload.id,
      email: payload.email,
    });
    const refreshToken = randomBytes(32).toString('hex');
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 12);
    return {
      accessToken,
      refreshTokenPlain: refreshToken,
      refreshTokenHashed: hashedRefreshToken,
    };
  }
}
