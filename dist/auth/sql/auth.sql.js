"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authSql = void 0;
exports.authSql = {
    insert: "Insert into auth (name,email,password,role) values($1,$2,$3,$4) returning *",
    findUserByEmail: "Select * from auth where email=$1",
    checkUser: "Select * from auth where email=$1 && password=$2",
};
//# sourceMappingURL=auth.sql.js.map