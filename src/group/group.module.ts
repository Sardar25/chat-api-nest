import { Module } from '@nestjs/common';
import { GroupService } from './group.service';
import { GroupController } from './group.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Group } from './entities/group.entity';
import { GroupMembersModule } from 'src/group-members/group-members.module';
import { User } from 'src/user/entities/user.entity';
import { GroupMember } from 'src/group-members/entities/group-member.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Group,User,GroupMember]), GroupMembersModule],
  controllers: [GroupController],
  providers: [GroupService],

})
export class GroupModule {}
