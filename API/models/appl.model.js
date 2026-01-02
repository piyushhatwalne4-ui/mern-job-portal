import mongoose from "mongoose";

const ApplySchema = new mongoose.Schema({
  _id: Number,
  jobId: Number,
  userId: Number,
  status: { type: String, default: "Applied" },
  resume: String,
  appliedAt: { type: Date, default: Date.now }
});

export default mongoose.model("apply_collection", ApplySchema);
