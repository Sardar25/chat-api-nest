import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { GroupService } from './group.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { GetUser } from 'src/common/decorators/get-user.decorator';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)

@Controller('group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  create(@GetUser('id') userId:string, @Body() createGroupDto: CreateGroupDto) {
    return this.groupService.create(userId, createGroupDto);
  }

  @Get()
  findAll() {
    return this.groupService.findAll();
  }

  @Get('/my-groups')
  getMyGroups(@GetUser('id') userId:string){
    return this.groupService.getMyGroups(userId);
  }

  @Get('/:id/group-members')
  getGroupMembers(@Param('id') groupId:string){
    return this.groupService.getGroupMembers(groupId);
  }

  @Post('/:id/join-group')
  joinGroup(@GetUser('id') userId:string, @Param('id') groupId:string){
    return this.groupService.joinGroup(userId,groupId);
  }
}
