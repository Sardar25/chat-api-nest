import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { GlobalExceptionHandler } from './common/filters/exception-handler.filter';
import { Validator } from 'class-validator';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('Chat App API')
    .setDescription('NestJS + Socket.IO Chat Application')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new GlobalExceptionHandler());
  
  app.useGlobalPipes(new ValidationPipe({
    transform:true,
    whitelist:true,
    exceptionFactory(errors) {
      const errorsArray = errors.flatMap((err)=> Object.values(err?.constraints || {}));
      throw new BadRequestException({ message:"Bad Request", errors:errorsArray ?? [] });
    },
  }))

  const configService = app.get(ConfigService);
  const PORT = configService.get('PORT') ?? 5000;
  await app.listen(PORT);
}
bootstrap();
