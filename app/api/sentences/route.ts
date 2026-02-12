import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Sentence from "@/lib/models/Sentence";
import Contribution from "@/lib/models/Contribution";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  console.log("--- API ROUTE START ---");
  try {
    await dbConnect();

    const { userId } = await auth();
    console.log("LOG: Auth userId:", userId);

    if (!userId) {
      console.warn("LOG: Unauthorized - No Clerk user found.");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    console.log("LOG: Request Body Received:", body);

    const { content, langScriptId, type } = body;

    // Validate fields
    if (!content || !langScriptId || !type) {
      console.error("LOG: Validation Failed. Missing fields:", { content, langScriptId, type });
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    console.log("LOG: Attempting to create Sentence...");
    const newSentence = await Sentence.create({
      content: content.trim(),
      langScript: langScriptId,
      type: "sentence",
      status: "pending",
      votes: 0,
    });
    console.log("LOG: Sentence created with ID:", newSentence._id);

    // ... existing code above

    console.log("LOG: Attempting to create Contribution log...");
    await Contribution.create({
      userId: userId,
      sentenceId: newSentence._id, // Updated key name
      type: "sentence",
      timestamp: new Date(),
    });
    console.log("LOG: Contribution logged successfully.");

    // ... existing code below

    return NextResponse.json({ success: true, data: newSentence });

  } catch (error: any) {
    console.error("LOG: CRITICAL API ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  } finally {
    console.log("--- API ROUTE END ---");
  }
}