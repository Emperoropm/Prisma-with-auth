"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const database_1 = require("../../config/database");
const auth_sql_1 = require("../sql/auth.sql");
const app_error_1 = require("../../error/app.error");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jwt_1 = require("../../utils/jwt");
class AuthService {
    async findUserByEmail(email) {
        const result = await database_1.pool1.query(auth_sql_1.authSql.findUserByEmail, [email]);
        return result.rows[0];
    }
    async insertQuery(auth) {
        const user = await this.findUserByEmail(auth.email);
        if (user)
            throw new app_error_1.AppError("Email already registered", 409, { email: "The email is already used" });
        const hashpassword = await bcrypt_1.default.hash(auth.password, 10);
        const result = await database_1.pool1.query(auth_sql_1.authSql.insert, [auth.name, auth.email, auth.password, auth.role]);
        return result.rows[0];
    }
    async loginQuery(email, password) {
        const user = await this.findUserByEmail(email);
        if (!user)
            throw new app_error_1.AppError("Email not exist", 401, { email: "Email not exist" });
        const match = await bcrypt_1.default.compare(password, user.password);
        if (!match)
            throw new app_error_1.AppError("Invalid credentials", 401, { message: "Invalid password" });
        let token = (0, jwt_1.generateToken)({ id: user.id, email: user.email, role: user.role });
        return token;
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map