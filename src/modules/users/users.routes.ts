import {Router} from "express";
import {signUp} from "./users.controller"
const router = Router();
router.post("/sign-up", signUp);

export default router;