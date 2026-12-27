import {requireAuthentication} from "../../middlewares/auth.middleware";
import {Router} from "express";
import {validateInputs} from "../../middlewares/validation.middleware";
import {BaseNoteSchema} from "./notes.schemas";
import {createNote} from "./notes.controllers";

const router = Router();

router.post("", requireAuthentication, validateInputs(BaseNoteSchema), createNote);

export default router;