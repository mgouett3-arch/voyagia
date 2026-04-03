import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { destination, duree, budget, interets } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { message: "Clé API manquante dans .env.local" },
        { status: 500 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Tu es un expert en voyage. Tu proposes des itinéraires clairs, en français, jour par jour.",
        },
        {
          role: "user",
          content:
            "Destination : " +
            destination +
            ". Durée : " +
            duree +
            " jours. Budget : " +
            budget +
            ". Centres d’intérêt : " +
            interets +
            ". Fais un programme détaillé.",
        },
      ],
    });

    return Response.json({
      message: completion.choices[0].message.content,
    });
  } catch (error: any) {
    console.error("Erreur API generate:", error);

    return Response.json(
      {
        message:
          error?.message || "Erreur côté serveur pendant la génération du voyage.",
      },
      { status: 500 }
    );
  }
}