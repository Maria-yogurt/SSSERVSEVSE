// export class CreatePostDto {
//     readonly title: string;
//     readonly content: string;
//     readonly userId: number;
// }


import { IsString, IsNumber } from 'class-validator';

export class CreatePostDto {
    @IsString()
    readonly title: string;

    @IsString()
    readonly content: string;

    // @IsNumber()
    // readonly userId: number;
    @IsString()
    readonly userId: string;
}