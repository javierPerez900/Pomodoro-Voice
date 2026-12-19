const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function processTextWithGroq(prompt: string) {
  const response = await fetch(`${API_URL}/api/pomodoro-ai`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error ?? "Error al consultar la IA.");
  }

  console.log("Respuesta de Groq:", data.content);

  const config = JSON.parse(data.content);
  const explanation =
    typeof config.explanation === "string" ? config.explanation.trim() : "";

  return { explanation, config };
}
