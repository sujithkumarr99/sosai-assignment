// components/chat/streamResponse.ts
export async function streamResponse({
  question,
  onPhase,
  onToken,
  onSources,
}: {
  question: string;
  onPhase: (phase: string) => void;
  onToken: (token: string) => void;
  onSources: (sources: any[]) => void;
}) {
  const res = await fetch("YOUR_STREAMING_API_URL_HERE", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: question }),
  });

  if (!res.ok || !res.body) {
    throw new Error("API Error");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (!line.trim()) continue;

      const json = JSON.parse(line);

      if (json.phase) onPhase(json.phase);
      if (json.token) onToken(json.token);
      if (json.sources) onSources(json.sources);
    }
  }
}
