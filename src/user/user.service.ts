import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    readonly userRepo:Repository<User>
  ) {}

  async create(createUserDto: CreateUserDto) {
    const userExist = await this.userRepo.findOneBy({ email:createUserDto.email });
    if(userExist){
      throw new BadRequestException('User with this email already exist');
    }
    const user = this.userRepo.create(createUserDto);
    await this.userRepo.save(user);
    let { password, ...userWithoutPassword  } = user;
    return userWithoutPassword;
  }

  async findByEmail(email:string) {
    return await this.userRepo.findOneBy({ email: email });
  }

  async findById(id:string) {
    return await this.userRepo.findOneBy({ id });
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  
  async saveUser(user:User) {
    return await this.userRepo.save(user);
  }

}
