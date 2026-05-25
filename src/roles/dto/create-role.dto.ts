// @ts-ignore
import {IsNumber, IsString} from "class-validator";


export class CreateRoleDto {
    @IsString({message: "Должно быть строкой"})
    readonly value: string;
    @IsString({message: "Должно быть строкой"})
    readonly description: string;
}