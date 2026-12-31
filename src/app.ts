import "./config/env";
import express, {type Express, type Request, type Response} from "express";
import cookieParser from "cookie-parser";
import {handleErrors} from "./middlewares/error.middleware";
import authRoutes from "./modules/auth/auth.routes";
import notesRoutes from "./modules/notes/notes.routes";
import session from "express-session";
import pg from "pg";
import connectPgSimple from "connect-pg-simple";

const app: Express = express();

const pgSession = connectPgSimple(session);
const pgPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

app.use(express.json());

app.use(cookieParser());
app.use(session({
    secret: process.env.COOKIE_SECRET!,
    store: new pgSession({
        pool: pgPool,
        tableName: "Session"
    }),
    resave: false,
    rolling: true,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        sameSite: "lax",
        maxAge: 14 * 24 * 60 * 60 * 1000
    },
    saveUninitialized: false
}));

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.use("/auth", authRoutes);
app.use("/notes", notesRoutes);

app.use(handleErrors);

export {app};