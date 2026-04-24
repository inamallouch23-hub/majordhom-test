export async function POST(req: Request) {
  const body = await req.json();

  console.log("Données reçues :", body);

  return new Response(
    JSON.stringify({ message: "OK" }),
    { status: 200 }
  );
}