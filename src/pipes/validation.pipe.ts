import {ArgumentMetadata, Injectable, PipeTransform} from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationException } from "src/exceptions/validation.exception";


@Injectable()
export class ValidationPipe implements PipeTransform<any> {
    async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
    if (metadata.type !== 'body') {
        return value;
    }
    
        //мой
    //добавили проверку
    if (!metadata.metatype || !value || typeof value !== 'object' || Array.isArray(value)) {
    return value;
    }
    //конец

        const obj = plainToClass(metadata.metatype, value);
        const errors = await validate(obj);

        //исправлена
        if (errors.length) {
            const messages = errors.map(err => {
                if (err.constraints) {
                    return `${err.property} - ${Object.values(err.constraints).join(', ')}`;
                    }
                 return `${err.property} - неизвестная ошибка валидации`;
                });
                throw new ValidationException(messages);
        }
        return value;
    }

}