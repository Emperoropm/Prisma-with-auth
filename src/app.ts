import  express  from "express";
import Authrouter from "./auth/route/auth.route";

import { errorHandler } from "./middleware/errorhandler";
const app=express();

app.use(express.json());

app.use("/auth",Authrouter);
app.use(errorHandler);

export default app;
