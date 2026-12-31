import "./config/env";
import express, {type Express, type Request, type Response} from "express";
import cookieParser from "cookie-parser";
import {handleErrors} from "./middlewares/error.middleware";
import authRoutes from "./modules/auth/auth.routes";
import notesRoutes from "./modules/notes/notes.routes";
import session from "express-session";
import pg from "pg";
import connectPgSimple from "connect-pg-simple";
import {rateLimit} from "express-rate-limit";

const app: Express = express();

// Rate limit
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    ipv6Subnet: 64, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
});
app.use(limiter);

// Parse JSON request bodies
app.use(express.json());

// Cookie and session
const pgSession = connectPgSimple(session);
const pgPool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});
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

// Routes
app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});
app.use("/auth", authRoutes);
app.use("/notes", notesRoutes);

// Error handler
app.use(handleErrors);

export {app};