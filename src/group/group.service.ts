import { Inject, Injectable } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Group } from './entities/group.entity';
import { GroupMember } from 'src/group-members/entities/group-member.entity';
import { SuccessResponse } from 'src/common/dtos/success-response.dto';
import { GroupMembersService } from 'src/group-members/group-members.service';
import { plainToInstance } from 'class-transformer';
import { UserDetailDto } from 'src/user/dto/user-detail.dto';

@Injectable()
export class GroupService {
  constructor(
    @InjectRepository(Group)
    readonly groupRepo: Repository<Group>,
    @InjectRepository(User)
    readonly userRepo: Repository<User>,
    @InjectRepository(GroupMember)
    readonly groupMemberRepo: Repository<GroupMember>,
    readonly dataSource: DataSource,
    readonly groupMemberService: GroupMembersService,
  ) {}
  async create(userId: string, createGroupDto: CreateGroupDto) {
    const response = await this.dataSource.transaction(async (manager) => {
      const group = manager.create(Group, {
        name: createGroupDto.name,
        owner: {
          id: userId,
        },
      });
      await manager.save(group);
      const groupMember = manager.create(GroupMember, {
        user: {
          id: userId,
        },
        group: {
          id: group.id,
        },
      });

      await manager.save(groupMember);

      return group;
    });

    return SuccessResponse.withData(response);
  }

  async findAll() {
    const groupList = await this.groupRepo.find();
    return SuccessResponse.withData(groupList);
  }

  async getMyGroups(userId: string) {
    const groupsList = await this.groupRepo
      .createQueryBuilder('group')
      .innerJoin(
        GroupMember,
        'group_member',
        'group_member.group_id = group.id',
      )
      .where('group_member.user_id = :userId', { userId })
      .getMany();
    return SuccessResponse.withData(groupsList);
  }

  async getGroupMembers(groupId: string) {
    const memberList = await this.userRepo
      .createQueryBuilder('user')
      .innerJoin(GroupMember, 'group_member', 'group_member.user_id = user.id')
      .where('group_member.group_id=:groupId', { groupId })
      .getMany();
    return SuccessResponse.withData(plainToInstance(UserDetailDto,memberList));
  }

  async joinGroup(userId:string, groupId: string) {
    const groupMember = this.groupMemberRepo.create({
      user:{ id:userId },
      group: { id:groupId }
    })
    await this.groupMemberRepo.save(groupMember);
    return SuccessResponse.empty("Group Joined Successfully");
  }
}
