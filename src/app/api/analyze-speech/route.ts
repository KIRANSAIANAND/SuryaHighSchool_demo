import { NextResponse } from "next/server";
import { analyzeSpeechTranscript } from "@/lib/groq";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript) {
      return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
    }

    const analysis = await analyzeSpeechTranscript(transcript);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Speech analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze speech" },
      { status: 500 }
    );
  }
}
