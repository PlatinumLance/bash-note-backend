import {Router} from "express";
import {signUp} from "./users.controller";
import {validateInputs} from "../../middlewares/validation.middleware";
import {CreateUserSchema} from "./user.schema";

const router = Router();
router.post("/sign-up", validateInputs(CreateUserSchema), signUp);
router.post("/sign-in");
export default router;