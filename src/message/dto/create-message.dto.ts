import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsUUID } from "class-validator";

export class CreateMessageDto {
    @ApiProperty()
    @IsUUID()
    groupId!:string

    @ApiProperty()
    @IsString()
    message!:string
}
