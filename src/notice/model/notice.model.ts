import { IsString } from "class-validator";

export class Notice{

    id?:number;

    title?:string;

    description?:string;

    date?:Date;

    
}