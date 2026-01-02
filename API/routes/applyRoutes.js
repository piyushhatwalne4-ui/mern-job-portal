import express from "express";
import * as applyController from "../controller/applyControler.js";

const router = express.Router();

router.post("/save", applyController.save);
router.get("/fetch", applyController.fetch);

export default router;
