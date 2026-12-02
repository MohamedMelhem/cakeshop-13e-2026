import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateIceCreamDto {


        @IsString({ message: "A név szöveg kell, hogy legyen" })
        @MinLength(3, { message: "A név min. 3 karakter hosszú kell legyen" })
        marka : string;
        iz : string;
        szarmazasiHely : string;
        @IsInt()
       @Min(0)
       suly : number;
    
}
