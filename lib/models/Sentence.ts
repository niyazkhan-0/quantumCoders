import mongoose from "mongoose";

const SentenceSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    langScript: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LangScript",
      required: true,
    },
    type: {
      type: String,
      enum: ["sentence", "translation", "annotation"],
      required: true,
    },
    // --- NEW FIELDS FOR PEER REVIEW ---
    status: {
      type: String,
      enum: ["pending", "validated", "rejected"],
      default: "pending",
    },
    votes: {
      type: Number,
      default: 0,
    },
    // ----------------------------------
  },
  { timestamps: true }
);

export default mongoose.models.Sentence || mongoose.model("Sentence", SentenceSchema);