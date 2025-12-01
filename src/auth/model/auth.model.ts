import {IsEmail, IsString,IsPositive,MinLength,IsEnum, IsNumber } from "class-validator";

export class AuthModel{

    @IsNumber()
    id?:number;

    @IsString()
    name?:string;


    @IsEmail()
    email?:string;

    @IsString()
    @MinLength(4,{message:"Must be minimum 4 character"})
    password?:string;

    @IsString()
    @IsEnum(["teacher","student","admin"],{message:"Role must be teacher, student and admin"})
    role?:string;

    constructor(id:number,name:string,email:string,password:string,role:string){

        this.email=email;
        this.id=id;
        this.name=name;
        this.password=password;
        this.role=role;
    }

}