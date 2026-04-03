export async function POST(req: Request) {
  const body = await req.json();

  const { destination, duree, budget, interets } = body;

  return Response.json({
    result: Voyage à ${destination} pendant ${duree} jours avec un budget ${budget}, centré sur ${interets}.,
  });
}