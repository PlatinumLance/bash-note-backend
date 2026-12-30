import {BaseNoteSchema, UpdateNoteInputSchema} from "./notes.schemas";
import * as z from "zod";

export type CreateNoteInput = z.infer<typeof BaseNoteSchema>;
export type UpdateNoteInput = z.infer<typeof UpdateNoteInputSchema>;