import { validate } from "class-validator";
import { AuthModel } from "../model/auth.model";
import { AuthService } from "../service/auth.service";
import {Request,Response,NextFunction} from "express";
import { AppError } from "../../error/app.error";

export class AuthController{

    authService:AuthService;
    constructor(){
     this.authService=new AuthService();

    }


    async insertUser(request:Request,response:Response,next:NextFunction):Promise<void>{
     
        try {
            let user = new AuthModel(request.body.id, request.body.name, request.body.email, request.body.password, request.body.role);
            console.log("email is " + request.body.email);
            const errors = await validate(user);
            if (errors.length > 0) {
                const validationError: Record<string, string> = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new AppError("validation failed", 400, validationError);
            }
           
            const result = await this.authService.insertQuery(request.body);
            const { password: _, ...safeUser } = result;

            response.status(201).json({
                message: "Successfully inserted",
                data: safeUser
            });


        } catch (error) {
            next(error);
        }
    }


    async login(request: Request, response: Response, next: NextFunction): Promise<void> {
        try {
            const result = await this.authService.loginQuery(request.body.email, request.body.password);
            response.status(200).json({
                message: "Login successfully",
                token: result
            });
        } catch (error) {
            next(error);
        }
    }
}