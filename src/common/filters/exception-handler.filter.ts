import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Request, Response } from 'express';
@Catch()
export class GlobalExceptionHandler implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {

       console.error(exception);
        
       const ctx = host.switchToHttp();
       const response = ctx.getResponse<Response>();

       let status = HttpStatus.INTERNAL_SERVER_ERROR;
       let message = "Internal Server Error";
       let errors = [];

       if(exception instanceof HttpException){
        status = exception.getStatus();
        const exceptionResponse = exception.getResponse();
        if(typeof exceptionResponse=="string"){
            message = exceptionResponse;
        }
        else if(typeof exceptionResponse=="object") {
            message = (exceptionResponse as any)?.message ?? exception.message;
            errors = (exceptionResponse as any)?.errors ?? [];
        }
       }
      response.status(status).json({
        success:false,
        message,
        errors
      });
    }
}