import {BaseNoteSchema} from "./notes.schemas";
import * as z from "zod";

export type NoteInput = z.infer<typeof BaseNoteSchema>