// LEXFORGE serverless API (Netlify Functions)
// Endpoints: GET /api/health, GET /api/leaderboard, POST /api/score
// Note: in-memory store resets on cold start; swap for a database in v2.
const scores = [];
exports.handler = async (event) => {
  const path = event.path.replace(/.*\/api/, "") || "/";
  const json = (statusCode, body) => ({
    statusCode,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(body),
  });
  if (event.httpMethod === "OPTIONS") return json(200, { ok: true });
  if (path === "/health") return json(200, { ok: true, service: "lexforge-api", time: new Date().toISOString() });
  if (path === "/leaderboard" && event.httpMethod === "GET")
    return json(200, { scores: [...scores].sort((a, b) => b.xp - a.xp).slice(0, 20) });
  if (path === "/score" && event.httpMethod === "POST") {
    try {
      const { name, xp, rank } = JSON.parse(event.body || "{}");
      if (!name || typeof xp !== "number") return json(400, { error: "name and numeric xp required" });
      scores.push({ name: String(name).slice(0, 40), xp, rank: rank || "Legal Initiate", at: new Date().toISOString() });
      return json(201, { ok: true, total: scores.length });
    } catch { return json(400, { error: "invalid JSON" }); }
  }
  return json(404, { error: "not found", path });
};
