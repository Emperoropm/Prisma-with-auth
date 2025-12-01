import { AuthModel } from "../model/auth.model";
export declare class AuthService {
    findUserByEmail(email: string): Promise<AuthModel>;
    insertQuery(auth: Omit<AuthModel, "id">): Promise<AuthModel>;
    loginQuery(email: string, password: string): Promise<string>;
}
//# sourceMappingURL=auth.service.d.ts.map