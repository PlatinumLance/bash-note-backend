import {requireAuthentication} from "../../middlewares/auth.middleware";
import {Router} from "express";
import {validateInputs} from "../../middlewares/validation.middleware";
import {BaseNoteSchema, UpdateNoteInputSchema} from "./notes.schemas";
import {createNote, getUserNoteById, updateNote, deleteUserNote} from "./notes.controllers";

const router = Router();

// Get note
router.get("/:noteId", requireAuthentication, getUserNoteById);

// Create user note
router.post("", requireAuthentication, validateInputs(BaseNoteSchema), createNote);

// Update note
router.patch("/:noteId", requireAuthentication, validateInputs(UpdateNoteInputSchema), updateNote);

// Delete note
router.delete("/:noteId", requireAuthentication, deleteUserNote);

export default router;