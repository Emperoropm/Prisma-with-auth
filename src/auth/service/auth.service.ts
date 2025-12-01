import { pool1 } from "../../config/database";
import { AuthModel } from "../model/auth.model";
import { authSql } from "../sql/auth.sql";
import { AppError } from "../../error/app.error";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/jwt";



export class AuthService{

 async findUserByEmail(email: string): Promise<AuthModel> {
        const result = await pool1.query(authSql.findUserByEmail, [email]);
        return result.rows[0];
    }

    async insertQuery(auth:Omit<AuthModel,"id">):Promise<AuthModel>{

        const user: AuthModel = await this.findUserByEmail(auth.email!);
     if (user) throw new AppError("Email already registered", 409, { email: "The email is already used" });

     const hashpassword = await bcrypt.hash(auth.password!,10);
        const result = await pool1.query(authSql.insert,[auth.name,auth.email,auth.password,auth.role]);
        return result.rows[0];
    }

     async loginQuery(email: string, password: string): Promise<string> {

        const user: AuthModel = await this.findUserByEmail(email);

        if (!user) throw new AppError("Email not exist", 401, { email: "Email not exist" });

        const match = await bcrypt.compare(password, user.password!);

        if (!match) throw new AppError("Invalid credentials", 401, { message: "Invalid password" });

        let token: string = generateToken({ id: user.id, email: user.email, role: user.role });
        return token;
    }

  


}