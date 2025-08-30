export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*"); // 배포 후 도메인으로 제한 권장
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  try {
    const { payload } = req.body || {};
    const apiRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY, // ← Vercel 환경변수
        },
        body: JSON.stringify(payload),
      }
    );

    const text = await apiRes.text();
    res.setHeader("Content-Type", "application/json");
    return res.status(apiRes.status).send(text);
  } catch (e) {
    return res.status(500).json({ error: e.message || "Proxy error" });
  }
}
