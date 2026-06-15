import { Request, Response } from "express";
import * as queries from "../db/queries";

import { getAuth } from "@clerk/express";
import { AwsDataApiSession } from "drizzle-orm/aws-data-api/pg";
import { error } from "node:console";

export const getAllProducts = async (req: Request, res: Response) => {

    try {
        const { userId } = getAuth(req);
        if (!userId) {
            return res.status(401).json({ Error: "Unauthorized" });
        }

        const products = await queries.getAllProducts({ userId });
        res.status(200).json(products);
    } catch (error) {
        console.error("Error getting products", error);
        res.status(500).json({ Error: "failed to get products" });
    }
};

export const getMyProducts = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuth(req);
        if(!userId) return res.status(401).json({error: "unothorized"});

        const products = await queries.getProductsByUserId(userId);
        res.status(200).json(products);
    } catch(error) {
        console.error("Error getting user products", error);
        res.status(500).json ({error: "failed to get products"})

    }
};


export const getProductById = async (req: Request, res: Response) => {
    try{
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        return res.status(400).json({ error: "invalid id" });
      }
      const product = await queries.getProductById(id);

      if(!product) return res.status(404).json({error: "product not found"});

      res.status(200).json(product);
    } catch (error){
        console.error("error getting product:", error);
        res.status(401).json({error: "product is not find by this id"});
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try{
      const {userId} = getAuth(req);
      if (!userId) return res.status(401).json( {error:"unothorzed"} );

      const {title, description, imageUrl } = req.body;

      if (!title || !description  || !imageUrl){
        res.status(400).json({ error: "Title, description, ImageUrl are required"})
        return;
      }

      const product = await queries.createProduct({
        title,
        description,
        imageUrl,
        userId,
      });   

      res.status(201).json(product);
    } catch (error){
        console.error("error in creating product:",error)
        res.status(500).json({error: "faied to create product"});
    }
    
};


export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuth(req);
        if (!userId) return res.status(401).json({error: "unothorized"});

        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: "invalid id" });
        }
        const {title, description, imageUrl } = req.body;

        const exisitingProduct = await queries.getProductById(id);
        if(!exisitingProduct) {
            res.status(404).json({error: "product not found"});
            return; 
        }

        if(exisitingProduct.userId !== userId) {
            res.status(403).json({error: "you can update ur own product"})
            return;
        }

        const product = await queries.updateProduct(id, {
            title,
            description,
            imageUrl,
        });

        res.status(200).json(product)
    } catch(error) {
        console.error("error update product:", error)
        res.status(500).json({error: "failed to update"});
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const {userId} = getAuth(req);
        if( !userId ) return res.status(401).json("unothorized")

        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: "invalid id" });
        }

        const existingProduct = await queries.getProductById(id);
        if (!existingProduct) {
            res.status(404).json({error: "product not exists"});
            return;
        }

        if (existingProduct.userId !== userId){
            res.status(403).json({error:"you can delete your own product"});
            return;
        }

        await queries.deleteProduct(id);
        res.status(200).json({ message: "prdouct deleted sucessfully"});
    }   catch (error){
        console.error("error deleting product:", error);
        res.status(500).json({ error: "failed to delete product "})
    }
};