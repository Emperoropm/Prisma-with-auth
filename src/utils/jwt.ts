import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const secret = process.env.JWT_SECRET_KEY as string;
const expiresIn = process.env.JWT_EXPIRES || "3d";


export const generateToken = (payload: any) => {
    const options: SignOptions = {
        expiresIn: "3d",
    };

    return jwt.sign(payload, secret, options);
}


export const verifyToken = (token: string) => {
    console.log("Secret is "+ secret);
    return jwt.verify(token, secret);
}