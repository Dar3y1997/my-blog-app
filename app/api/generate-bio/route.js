export async function POST(req) {
  try {
    const { tone } = await req.json();

    const prompt = `Write a ${tone} bio for a web developer named Shalom Daramola. He is based in Nigeria and studies Frontend Frameworks at GMT Software Solutions. His skills include React, Next.js, Tailwind CSS, JavaScript, TypeScript and Node.js. His goal is to become a Full-Stack Developer. Write in first person, 3 to 4 sentences only. Return only the bio text, nothing else.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemma-3-4b-it:free",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Request failed: ${errText}`);
    }

    const data = await response.json();
    const bio = data.choices[0]?.message?.content?.trim();

    if (!bio) throw new Error("No text was generated");

    return Response.json({ bio });

  } catch (error) {
    console.error("AI error:", error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}