import {requireAuthentication} from "../../middlewares/auth.middleware";
import {Router} from "express";
import {testNote} from "./notes.controllers";

const router = Router();

router.get("/test", requireAuthentication, testNote);
router.post("", requireAuthentication);

export default router;