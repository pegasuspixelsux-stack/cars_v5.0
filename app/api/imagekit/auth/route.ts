import { createHmac, randomUUID } from "node:crypto";

/**
 * Signs ImageKit client uploads. The private key never leaves the server.
 * Callers must send a valid Firebase ID token (verified with Firebase's
 * accounts:lookup endpoint) so only signed-in dealers can upload.
 */
export async function GET(request: Request) {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!privateKey || !apiKey) {
    return Response.json({ error: "Las subidas no están configuradas en el servidor." }, { status: 503 });
  }

  const idToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!idToken) return Response.json({ error: "Iniciá sesión para subir imágenes." }, { status: 401 });

  const lookup = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
    cache: "no-store",
  });
  if (!lookup.ok) return Response.json({ error: "Tu sesión expiró. Volvé a iniciar sesión." }, { status: 401 });

  const token = randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 10 * 60; // ImageKit allows up to 1 hour
  const signature = createHmac("sha1", privateKey).update(token + expire).digest("hex");

  return Response.json(
    { token, expire, signature },
    { headers: { "Cache-Control": "no-store" } },
  );
}
