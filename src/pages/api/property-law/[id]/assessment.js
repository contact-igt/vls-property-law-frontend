export default async function handler(req, res) {
  if (req.method !== "PATCH") {
    res.setHeader("Allow", ["PATCH"]);
    return res.status(405).end("Method Not Allowed");
  }

  const apiServer = process.env.NEXT_PUBLIC_API_SERVER;
  const configuredApiBase = apiServer === "production"
    ? process.env.NEXT_PUBLIC_PRODUCTION_API_URL
    : apiServer === "stage"
      ? process.env.NEXT_PUBLIC_STAGE_API_URL
      : process.env.NEXT_PUBLIC_LOCALHOST_API_URL;
  const backendBase = process.env.BACKEND_BASE_URL || configuredApiBase || process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!backendBase) return res.status(500).json({ message: "Backend base URL not configured" });

  const clientKey = process.env.PROPERTY_LAW_CLIENT_KEY || process.env.NEXT_PUBLIC_CLIENT_KEY || "vls_law";
  try {
    const backendRes = await fetch(`${backendBase.replace(/\/$/, "")}/property-law/${encodeURIComponent(req.query.id)}/assessment`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "X-Client-Key": clientKey },
      body: JSON.stringify(req.body || {}),
    });
    const body = await backendRes.text();
    let data;
    try { data = JSON.parse(body); } catch { data = { message: body }; }
    return res.status(backendRes.status).json(data);
  } catch (error) {
    console.error("Property Law assessment proxy error:", error);
    return res.status(500).json({ message: "Internal error" });
  }
}
