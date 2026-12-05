import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!authHeader.startsWith("Bearer ")) return json({ error: "Autentificare necesară." }, 401);
    if (!openaiKey) return json({ error: "Lipsește secretul OPENAI_API_KEY în Supabase." }, 500);

    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: authHeader },
    });
    if (!userRes.ok) return json({ error: "Sesiune invalidă. Conectează-te din nou." }, 401);
    const user = await userRes.json();
    if ((user.email || "").toLowerCase() !== "alexandrujoanta6@gmail.com") {
      return json({ error: "GTA AI este disponibil numai administratorului." }, 403);
    }

    const { prompt } = await req.json();
    if (typeof prompt !== "string" || !prompt.trim()) return json({ error: "Scrie ce joc vrei să adaugi." }, 400);

    const instructions = `Ești GTA AI, asistent de cercetare pentru catalogul GTA HUB. Caută pe web informații actuale și credibile despre jocul cerut. Folosește prioritar surse oficiale (Rockstar Games, publisher/developer, platformele oficiale). Nu inventa date. Dacă o informație nu este confirmată, las-o goală și explică în descriere. Răspunde numai cu un obiect JSON cu forma: {"game":{"title":"...","release_year":"...","platforms":"...","description":"...","cover_url":"","sources":[{"title":"...","url":"https://..."}]}}. Pentru cover_url folosește doar o adresă directă de imagine verificabilă; dacă nu găsești una, las-o goală. Nu confunda data anunțului cu data lansării.`;
    const aiRes = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions,
        input: prompt,
        tools: [{ type: "web_search_preview" }],
        text: { format: { type: "json_object" } },
      }),
    });
    const aiData = await aiRes.json();
    if (!aiRes.ok) return json({ error: aiData?.error?.message || "Eroare la serviciul AI." }, 502);
    const output = (aiData.output || []).flatMap((item: any) => item.content || [])
      .find((part: any) => part.type === "output_text")?.text || aiData.output_text;
    if (!output) return json({ error: "AI-ul nu a returnat rezultate." }, 502);
    let parsed;
    try { parsed = JSON.parse(output); } catch { return json({ error: "Răspunsul AI nu a putut fi citit." }, 502); }
    return json(parsed);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Eroare neașteptată." }, 500);
  }
});
