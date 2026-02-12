import mongoose from "mongoose";

const LanguageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.models.Language ||
  mongoose.model("Language", LanguageSchema);
