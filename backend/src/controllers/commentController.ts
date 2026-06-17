import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import * as queires from "../db/queries";
import { queryObjects } from "node:v8";
// removed unused imports

export const createComment = async(req: Request, res: Response) => {
    try{
        const { userId } = req.body;
        if ( !userId ) return res.status(401).json({error: "unotorized"});

        const productIdParam = req.params.productId;
        const productId = Array.isArray(productIdParam) ? productIdParam[0] : productIdParam;
        const { content } = req.body;

        if (!productId) return res.status(400).json({ error: "productId is required" });
        if (!content) return res.status(404).json({error: "comment content is required"});

        const product = await queires.getProductById(productId);
        if (!product) return res.status(404).json({error: "product not found"});

        const comment = await queires.createComment({
            content,
            userId,
            productId,
        });

        res.status(201).json(comment)
    } catch (error){
        console.error("error creating comments:", error);
        res.status(500).json({error: "failed to create comment"});
    }
};

export const deleteComment = async (req: Request, res: Response) => {
    try{
        const { userId } = getAuth(req);
        if (!userId) return res.status(401).json({ error: "unauthorized"});

        const commentIdParam = req.params.commentId;
        const commentId = Array.isArray(commentIdParam) ? commentIdParam[0] : commentIdParam;
        if (!commentId) return res.status(400).json({ error: "commentId is required" });

        const existingComment = await queires.getCommentsById(commentId);
        if (!existingComment) return res.status(404).json({error: "comment not found"});

        if (existingComment.userId !== userId){
            return res.status(403).json({error: "you can only delete your comment"});
        }

        await queires.deleteComment(commentId);
        res.status(200).json({message: "comment deleted successfully"});
    } catch (error){
        console.error("Error deletion comment:", error)
        res.status(500).json({error: "failed to delete"});
    }
};