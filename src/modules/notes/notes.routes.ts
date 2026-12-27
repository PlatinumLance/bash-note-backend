import {requireAuthentication} from "../../middlewares/auth.middleware";
import {Router} from "express";
import {validateInputs} from "../../middlewares/validation.middleware";
import {BaseNoteSchema} from "./notes.schemas";
import {createNote, getNoteByNoteId} from "./notes.controllers";

const router = Router();

router.get("/:noteId", requireAuthentication, getNoteByNoteId);
router.post("", requireAuthentication, validateInputs(BaseNoteSchema), createNote);

export default router;