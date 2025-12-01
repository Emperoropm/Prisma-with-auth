import { AuthController } from "../controller/auth.controller";
import { Router } from "express";
import { Request,Response,NextFunction } from "express";

const router=Router();

let authController = new AuthController();

router.post("/register",(request:Request,response:Response,next:NextFunction)=>{
    authController.insertUser(request,response,next);

});

router.post("/login",(request,response,next)=>{

    authController.login(request,response,next);
});

export default router;