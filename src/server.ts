import "./config/env";
import {app} from './app';

const port = 5000;

const databaseConnection = process.env.DATABASE_URL;
const cookieSecret = process.env.COOKIE_SECRET;

if (!databaseConnection) {
    console.error("Server closed. Database connection not found.");
    process.exit(1);
}

if (!cookieSecret) {
    console.error("Server closed. Cookie secret not found.");
    process.exit(1);
}

const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

const shutdown = () => {
    console.log("\nShutting down...");
    server.close(() => {
        console.log("Server closed. Cleanup complete.");
        process.exit(0);
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);