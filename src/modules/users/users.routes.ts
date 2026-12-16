import {Router} from "express";
import {signUp, signIn, signOut} from "./users.controller";
import {validateInputs} from "../../middlewares/validation.middleware";
import {CreateUserSchema, SignInSchema} from "./user.schema";

const router = Router();
router.post("/sign-up", validateInputs(CreateUserSchema), signUp);
router.post("/sign-in", validateInputs(SignInSchema), signIn);
router.post("/sign-out", signOut);
export default router;