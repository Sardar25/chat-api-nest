import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { UserDetailDto } from 'src/user/dto/user-detail.dto';

@Exclude()
export class MessageDetailDto {

  @Expose()  
  id!: string;

  @Expose()  
  content!: string;

  @Expose()  
  createdAt!: Date;

  @Expose()
  @Type()
  sender!: UserDetailDto;
   
}

