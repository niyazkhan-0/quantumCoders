import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Sentence from "@/lib/models/Sentence";

export async function GET() {
  try {
    await dbConnect();
    // Fetch sentences that aren't validated yet
    const pendingSentences = await Sentence.find({ status: "pending" })
      .populate("langScript")
      .limit(10); // Fetch in small batches

    return NextResponse.json(pendingSentences);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}   