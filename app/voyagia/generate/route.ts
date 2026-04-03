import OpenAI from "openai";

export async function POST(req: Request) {
  const { destination } = await req.json();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Tu es un expert en voyage. Tu proposes des itinéraires simples, clairs et agréables à lire.",
      },
      {
        role: "user",
        content: "Propose un programme de voyage sur 3 jours à " + destination,
      },
    ],
  });

  return Response.json({
    message: completion.choices[0].message.content,
  });
}