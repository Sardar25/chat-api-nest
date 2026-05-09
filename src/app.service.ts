import { Injectable, NotFoundException } from '@nestjs/common';
import { SuccessResponse } from './common/dtos/success-response.dto';

@Injectable()
export class AppService {
  getHello() {
    return SuccessResponse.empty();
  }
}
