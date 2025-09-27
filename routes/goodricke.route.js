import express from "express"
import { createStockEntry, getStockEntriesByDate } from "../controllers/goodricke.controller.js";

const goodrickeRouter = express.Router();

goodrickeRouter.post("/add",createStockEntry);
goodrickeRouter.get("/get",getStockEntriesByDate);

export default goodrickeRouter;