import express from 'express';

const router = express.Router();

//to load a configuration of controller
import * as jobController from '../controller/jobController.js';

router.post("/save",jobController.save);
router.get("/fetch",jobController.fetch);
router.patch("/update",jobController.update);
router.delete("/delete",jobController.deleteUser);

export default router;