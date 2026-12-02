import { IsBoolean, IsEnum, IsInt, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator";
import { CakeType } from "../../generated/prisma/enums.js";

export class CreateCakeDto {
    @IsString({ message: "A név szöveg kell, hogy legyen" })
    @MinLength(3, { message: "A név min. 3 karakter hosszú kell legyen" })
    name: string;

    @IsInt()
    @Min(0)
    price: number;

    @IsInt()
    @IsPositive()
    meret: number;

    @IsEnum(CakeType)
    fajta: CakeType;

    @IsOptional()
    @IsBoolean()
    lactoseFree?: boolean
}
