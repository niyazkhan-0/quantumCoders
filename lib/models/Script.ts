import mongoose from "mongoose";

const ScriptSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.models.Script ||
  mongoose.model("Script", ScriptSchema);
