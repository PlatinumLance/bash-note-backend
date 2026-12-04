import express, {type Express, type Request, type Response} from 'express';
import cookieParser from "cookie-parser";
import usersRoutes from "./modules/users/users.routes";
import {handleErrors} from "./middlewares/error.middleware";

const app: Express = express();
app.use(cookieParser());

app.get('/', (req: Request, res: Response) => {
	res.send('Hello World!');
});

app.use("/users", usersRoutes);

app.use(handleErrors);

export {app};