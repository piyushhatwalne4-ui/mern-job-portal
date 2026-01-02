import '../models/connection.js';
import ApplySchemaModel from "../models/appl.model.js";
import path from "path";
import fs from "fs";

// SAVE APPLY// APPLY JOB WITH RESUME
export const save = async (req, res) => {
  try {
    const last = await ApplySchemaModel.findOne().sort({ _id: -1 });
    const _id = last ? last._id + 1 : 1;

    let resumeName = "";

    if (req.files && req.files.resume)
     {
      const resume = req.files.resume;

      resumeName = Date.now() + "-" + resume.name;

      const uploadPath = path.join(
        process.cwd(),
        "uploads/resumes",
        resumeName
      );

      resume.mv(uploadPath);
    }

    const data = {
      _id,
      jobId: req.body.jobId,
      userId: req.body.userId,
      resume: resumeName,
      status: "Applied"
    };

    await ApplySchemaModel.create(data);

    res.status(201).json({ status: true, msg: "Applied with resume" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ status: false });
  }
};
// FETCH APPLY (by jobId / userId)
export const fetch = async (req, res) => {
  try {
    const condition = req.query;
    const data = await ApplySchemaModel.find(condition);
    res.json(data);
  } catch (err) {
    res.status(500).json([]);
  }
};
