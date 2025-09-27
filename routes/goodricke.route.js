import express from "express"
import { createStockEntry, getStockEntriesByDate } from "../controllers/goodricke.controller.js";

const goodrickeRouter = express.Router();

goodrickeRouter.post("/add",createStockEntry);
goodrickeRouter.get("/get",getStockEntriesByDate);
goodrickeRouter.get("/health", async(req, res) => {
    console.log("healthy")
    return res.status(201).json({success : true , message :"OK"})
});

export default goodrickeRouter;