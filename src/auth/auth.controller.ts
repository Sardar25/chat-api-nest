import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Headers,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { GetUser } from 'src/common/decorators/get-user.decorator';

@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.authService.createUser(createUserDto);
  }

  @Post('login')
  LoginUser(@Body() loginDto:LoginDto){
    return this.authService.login(loginDto);
  }

  @Post('refresh-token')
  RefreshToken(@Headers('authorization') token, @Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshToken(token, refreshTokenDto.refreshToken)
  }

  @UseGuards(JwtAuthGuard)
  @Get('current-user')
  getCurrentUser(@GetUser('id') userId) {
    return this.authService.getCurrentUser(userId);
  }
}
