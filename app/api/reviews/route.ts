import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Sentence from "@/lib/models/Sentence";
import Review from "@/lib/models/Review";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { sentenceId, vote } = await req.json();

    // 1. Record the individual review
    await Review.create({ userId, sentenceId, vote });

    // 2. Update the total votes on the Sentence
    const updatedSentence = await Sentence.findByIdAndUpdate(
      sentenceId,
      { $inc: { votes: vote } },
      { new: true }
    );

    // 3. Logic: If votes reach +3, it's officially validated
    if (updatedSentence.votes >= 3) {
      updatedSentence.status = "validated";
      await updatedSentence.save();
    } 
    // If votes drop to -3, it's rejected
    else if (updatedSentence.votes <= -3) {
      updatedSentence.status = "rejected";
      await updatedSentence.save();
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "You have already reviewed this." }, { status: 400 });
    }
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}