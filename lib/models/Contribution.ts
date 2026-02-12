import mongoose from "mongoose";

const ContributionSchema = new mongoose.Schema(
  {
    userId: {
      type: String, // Clerk user ID
      required: true,
    },
    type: {
      type: String,
      enum: [
        "sentence",
        "translation",
        "pos_tag",
        "ner_tag",
        "sentiment",
        "speech"
      ],
      required: true,
    },
    // CHANGED: renamed from 'sentence' to 'sentenceId' for clarity
    sentenceId: { 
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sentence",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Contribution ||
  mongoose.model("Contribution", ContributionSchema);