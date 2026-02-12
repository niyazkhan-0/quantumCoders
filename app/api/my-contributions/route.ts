import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
// Register Sentence model so populate works
import Sentence from "@/lib/models/Sentence"; 
import Contribution from "@/lib/models/Contribution";

export async function GET() {
  try {
    await dbConnect();
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Use "sentence" to match your Contribution schema field name
    const contributions = await Contribution.find({ userId })
      .populate({
        path: "sentence", 
        model: Sentence,
      })
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: contributions });
  } catch (error: any) {
    console.error("Fetch Error:", error.message);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}