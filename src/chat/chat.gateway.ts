import { JwtService } from '@nestjs/jwt';
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { CreateMessageDto } from 'src/message/dto/create-message.dto';
import { MessageService } from 'src/message/message.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class ChatGateway {
  constructor(
    readonly jwtService: JwtService,
    readonly messageService: MessageService
  ) {}

  @WebSocketServer()
  server!: Server;

  afterInit() {
    this.server.use(async (socket, next) => {
      try {
        const token = socket.handshake.auth.token;
        if (!token) {
          return next(new Error('Unauthorized'));
        }
        const payload = await this.jwtService.verifyAsync(token);
        socket.data.user = payload;
        next();
      } catch {
        next(new Error('Unauthorized'));
      }
    });
  }

  async handleConnection(client: Socket) {
  }

  handleDisconnect(client: any) {
    console.log('Disconnected:', client.id);
  }

  @SubscribeMessage('message')
  async handleMessage(@MessageBody() messageBody: CreateMessageDto, @ConnectedSocket() client:Socket) {
   const userId = client.data.user.sub;
   const message = await this.messageService.create(userId,messageBody);
   this.server.emit('message', message);
  }
}
