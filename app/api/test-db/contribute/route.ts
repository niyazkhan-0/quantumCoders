import { NextResponse } from "next/server";
import dbConnect from "@/lib/db"; // ✅ default import
import Sentence from "@/lib/models/Sentence";
import Contribution from "@/lib/models/Contribution";
import { auth } from "@clerk/nextjs/server"; // ✅ correct for App Router

export async function POST(req: Request) {
  try {
    await dbConnect();

    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { langScriptId, type } = body;

    if (!langScriptId || !type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const sentence = await Sentence.create({
      lang_script: langScriptId,
      type,
      timestamp: new Date(),
    });

    await Contribution.create({
      user_id: userId,
      type: "sentence",
      timestamp: new Date(),
    });

    return NextResponse.json({
      success: true,
      sentence,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
