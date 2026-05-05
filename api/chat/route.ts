import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: Request) {
  const { messages } = await request.json();

  const response = await client.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: "You are a helpful personal assistant.",
      },
      ...messages,
    ],
  });

  return new Response(JSON.stringify(response.choices[0].message));
}
