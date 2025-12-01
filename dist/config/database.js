"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool1 = void 0;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.pool1 = new pg_1.Pool({
    user: "postgres",
    password: "iphone8plus",
    host: "localhost",
    port: process.env.PGPORT ? parseInt(process.env.PGPORT) : 5432,
    database: "practiceAuth"
});
//# sourceMappingURL=database.js.map