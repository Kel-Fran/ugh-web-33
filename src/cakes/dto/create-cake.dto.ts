import { CakeType } from '../../generated/prisma/enums.js';
import { IsString, MinLength, IsInt, Min, IsPositive, IsEnum, IsBoolean, IsOptional, } from 'class-validator';

export class CreateCakeDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsInt()
    @Min(0)
    price: number;

    @IsInt()
    @IsPositive()
    size: number;

    @IsEnum(CakeType)
    type: CakeType;

    @IsBoolean()
    @IsOptional()
    isLactoseFree?:boolean;
}
