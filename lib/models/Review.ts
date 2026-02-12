import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Clerk ID
  sentenceId: { type: mongoose.Schema.Types.ObjectId, ref: "Sentence", required: true },
  vote: { type: Number, enum: [1, -1], required: true }, // 1 for Up, -1 for Down
}, { timestamps: true });

// Prevent duplicate reviews from the same user on the same sentence
ReviewSchema.index({ userId: 1, sentenceId: 1 }, { unique: true });

export default mongoose.models.Review || mongoose.model("Review", ReviewSchema);