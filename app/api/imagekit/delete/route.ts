/**
 * Deletes ImageKit files for a removed vehicle. Private key stays on the server;
 * callers must send a valid Firebase ID token (checked via accounts:lookup).
 */
export async function POST(request: Request) {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!privateKey || !apiKey) {
    return Response.json({ error: "ImageKit no está configurado en el servidor." }, { status: 503 });
  }

  const idToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!idToken) return Response.json({ error: "Iniciá sesión para borrar imágenes." }, { status: 401 });

  const lookup = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
    cache: "no-store",
  });
  if (!lookup.ok) return Response.json({ error: "Tu sesión expiró. Volvé a iniciar sesión." }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { fileIds?: unknown } | null;
  const fileIds = Array.isArray(body?.fileIds)
    ? body.fileIds.filter((x): x is string => typeof x === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(x)).slice(0, 50)
    : [];
  if (fileIds.length === 0) return Response.json({ deleted: 0 });

  const res = await fetch("https://api.imagekit.io/v1/files/batch/deleteByFileIds", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`,
    },
    body: JSON.stringify({ fileIds }),
  });
  if (!res.ok) return Response.json({ error: "ImageKit rechazó el borrado." }, { status: 502 });
  return Response.json({ deleted: fileIds.length });
}
