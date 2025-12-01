"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const class_validator_1 = require("class-validator");
const auth_model_1 = require("../model/auth.model");
const auth_service_1 = require("../service/auth.service");
const app_error_1 = require("../../error/app.error");
class AuthController {
    authService;
    constructor() {
        this.authService = new auth_service_1.AuthService();
    }
    async insertUser(request, response, next) {
        try {
            let user = new auth_model_1.AuthModel(request.body.id, request.body.name, request.body.email, request.body.password, request.body.role);
            console.log("email is " + request.body.email);
            const errors = await (0, class_validator_1.validate)(user);
            if (errors.length > 0) {
                const validationError = {};
                for (const err of errors) {
                    if (err.constraints) {
                        const message = Object.values(err.constraints);
                        if (message.length > 0 && typeof message[0] === "string") {
                            validationError[err.property] = message[0];
                        }
                    }
                }
                throw new app_error_1.AppError("validation failed", 400, validationError);
            }
            const result = await this.authService.insertQuery(request.body);
            const { password: _, ...safeUser } = result;
            response.status(201).json({
                message: "Successfully inserted",
                data: safeUser
            });
        }
        catch (error) {
            next(error);
        }
    }
    async login(request, response, next) {
        try {
            const result = await this.authService.loginQuery(request.body.email, request.body.password);
            response.status(200).json({
                message: "Login successfully",
                token: result
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map