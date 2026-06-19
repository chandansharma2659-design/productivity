import type { Request, Response } from "express";
import * as queries from "../db/queries";

import { getAuth } from "@clerk/express"

export async function syncUser(req: Request, res: Response) {
    try {
        const { userId } = getAuth(req);
        if (!userId) return res.status(401).json({ message: "Unauthorized" });

        const { email, name, imageUrl, imageURL } = req.body;
        const resolvedImageUrl = imageUrl ?? imageURL;

        if (!email || !name || !resolvedImageUrl ) {
            return res.status(401).json ({ message: "Missing required fields" });
        }

        const user = await queries.upsertUser({
            id: userId,
            email,
            name,
            imageUrl: resolvedImageUrl,
        });

        // Record login history on every sign-in sync
        const ipAddress: string | null =
            (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ??
            req.socket.remoteAddress ??
            null;
        const userAgent = req.headers["user-agent"] ?? null;

        await queries.recordLoginHistory({
            userId,
            ipAddress,
            userAgent,
        });

        return res.status(200).json({ user });
    } catch (error) {
        console.log("error syncing user:", error);
        res.status(500).json({error: "failed to user sync"})
    }
}