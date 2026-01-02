import '../models/connection.js';
import JobSchemaModel from "../models/job.model.js";

export const save = async (req, res) => {
  try {
    console.log("hi");
    const last = await JobSchemaModel.findOne().sort({ _id: -1 });
    const _id = last ? last._id + 1 : 1;

    const jobDetails = { ...req.body, _id };
    await JobSchemaModel.create(jobDetails);

    res.status(201).json({ status: true, msg: "Job Posted" });
  } catch (err) {
    res.status(500).json({ status: false, msg: "Error" });
  }
};

export const fetch = async (req, res) => {
  try {
   // console.log("h1");
    const condition = req.query;
    const jobs = await JobSchemaModel.find(condition);
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json([]);
  }
};

export const update = async (req, res) => {
  try {
    await JobSchemaModel.updateOne(req.query, { $set: req.body });
    res.json({ status: true, msg: "Job Updated" });
  } catch (err) {
    res.status(500).json({ status: false });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await JobSchemaModel.deleteOne(req.query);
    res.json({ status: true, msg: "Job Deleted" });
  } catch (err) {
    res.status(500).json({ status: false });
  }
};
