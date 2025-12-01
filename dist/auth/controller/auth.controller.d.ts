import { AuthService } from "../service/auth.service";
import { Request, Response, NextFunction } from "express";
export declare class AuthController {
    authService: AuthService;
    constructor();
    insertUser(request: Request, response: Response, next: NextFunction): Promise<void>;
    login(request: Request, response: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=auth.controller.d.ts.map