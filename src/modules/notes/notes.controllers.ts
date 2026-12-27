import type {Request, Response} from "express";

export function testNote(req: Request, res: Response) {
    return res.status(200).json(
        {
            "success": true,
            "message": "Request received"
        }
    );
}