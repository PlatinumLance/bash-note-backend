import "./config/env";
import express, {type Express, type Request, type Response} from "express";
import cookieParser from "cookie-parser";
import {handleErrors} from "./middlewares/error.middleware";
import usersRoutes from "./modules/users/users.routes";

const app: Express = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req: Request, res: Response) => {
	res.send("Hello World!");
});

app.use("/users", usersRoutes);

app.use(handleErrors);

export {app};