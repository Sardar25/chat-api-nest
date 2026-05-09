import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (key: string, context: ExecutionContext) => {
    let user = context.switchToHttp().getRequest().user;
    if (key) {
      return user?.[key];
    }
    return user;
  },
);
