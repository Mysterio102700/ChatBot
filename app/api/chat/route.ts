import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse, NextRequest } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    // Safety Check: Ensure message is a string and not empty
    if (!message || typeof message !== "string") {
        return NextResponse.json({ error: "Message must be a valid string" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel(
      { model: "gemini-3.1-flash-lite" },
    );

    const chat = model.startChat({
      history: history || [],
    });

    // FIX: Pass as a structured part to avoid "not iterable" error
    const result = await chat.sendMessage([{ text: message }]);
    
    const response = await result.response;
    return NextResponse.json({ text: response.text() });

  } catch (error) {
    console.error("Gemini Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}