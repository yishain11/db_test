import { Router } from "express"
import { findDoc, getMongoCollection } from "../utils/mongo.utils.js"

export const testRouter = Router()

testRouter.get("/searchMongo", async (req, res) => {
    try {
        const results = await findDoc()
        res.status(201).json({ res: JSON.stringify(results) })
    } catch (error) {
        console.log(`error`, error);
        res.status(500).end(error)
    }
})
