import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  create(@GetUser('id') userId, @Body() createMessageDto: CreateMessageDto) {
    return this.messageService.create(userId, createMessageDto);
  }

  @ApiQuery({
    name: 'groupId',
    required: false,
  })
  @Get()
  findAll(@Query('groupId') groupId?: string) {
    return this.messageService.findAll(groupId);
  }
}
