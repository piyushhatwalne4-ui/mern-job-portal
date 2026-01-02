import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  _id: Number,
  title: String,
  company: String,
  location: String,
  experience: String,
  salary: String,
  jobType: String,
  description: String,
  skills: String,
  status: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

const JobSchemaModel = mongoose.model("job_collection", JobSchema);

export default JobSchemaModel;