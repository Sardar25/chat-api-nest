import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsString, MinLength } from 'class-validator';

@Exclude()
export class UserDetailDto {

  @Expose()  
  id!: string;

  @Expose()  
  name!: string;

  @Expose()  
  email!: string;
   
}

