import {Pool} from "pg";
import dotenv from "dotenv";

dotenv.config();
export const pool1= new Pool({
 user: "postgres",
    password: "iphone8plus",
    host: "localhost",
    port: process.env.PGPORT ? parseInt(process.env.PGPORT) : 5432,
    database: "practiceAuth"

    // user: process.env.PGUSER,
    // password: process.env.PGPASSWORD,
    // host: process.env.PGHOST,
    // port: process.env.PGPORT ? parseInt(process.env.PGPORT) : 5432,
    // database: process.env.PGDATABASE
});