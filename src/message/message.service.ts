import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { Repository } from 'typeorm';
import { SuccessResponse } from 'src/common/dtos/success-response.dto';
import { plainToInstance } from 'class-transformer';
import { MessageDetailDto } from './dto/message-detail.dto';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    readonly messageRepo: Repository<Message>,
  ) {}

  async create(userId: string, createMessageDto: CreateMessageDto) {
    const message = this.messageRepo.create({
      content: createMessageDto.message,
      group: {
        id: createMessageDto.groupId,
      },
      sender: {
        id: userId,
      },
    });
    await this.messageRepo.save(message);
    const msgAgain = await this.messageRepo.findOne({ where:{ id: message.id }, relations:{ sender:true } })
    return msgAgain;
    // return await this.messageRepo.findOne({
    //   where: { id: message.id },
    //   relations: { sender: true },
    // });
  }

  async findAll(groupId?: string) {
    const qb = this.messageRepo
      .createQueryBuilder('message')
      .leftJoinAndSelect('message.sender', 'sender');

    if (groupId) {
      qb.where('message.group_id = :groupId', { groupId });
    }

    return SuccessResponse.withData(
      plainToInstance(MessageDetailDto, await qb.getMany()),
    );
  }

  findOne(id: number) {
    return `This action returns a #${id} message`;
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    return `This action updates a #${id} message`;
  }

  remove(id: number) {
    return `This action removes a #${id} message`;
  }
}
