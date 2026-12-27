import * as z from "zod";

export const BaseNoteSchema = z.object({
    format: z.enum(["MARKDOWN", "RICH_TEXT"], "Format must be MARKDOWN or RICH_TEXT!"),
    title: z.string(),
    content: z.string().optional(),
    richContent: z.json().nullable().optional()
});