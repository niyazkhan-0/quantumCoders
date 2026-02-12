import mongoose from "mongoose";

const LangScriptSchema = new mongoose.Schema({
  language: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Language",
    required: true,
  },
  script: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Script",
    required: true,
  },
});

export default mongoose.models.LangScript ||
  mongoose.model("LangScript", LangScriptSchema);
