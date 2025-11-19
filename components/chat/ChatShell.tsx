"use client";

import { useEffect, useState } from "react";
import ChatInput from "@/components/chat/ChatInput";
import MessageList from "@/components/chat/MessageList";
import { streamResponse } from "@/components/chat/streamResponse";



type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  sources?: { title: string; url: string }[];
};

export default function ChatShell({ initialQuery = "" }: { initialQuery?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState<string | null>(null);

  function pushMessage(m: Message) {
    setMessages((prev) => [...prev, m]);
  }

  function resetChat() {
    setMessages([]);
    setLoadingPhase(null);
  }

  async function handleSend(userText: string) {
    if (!userText.trim()) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", text: userText };
    pushMessage(userMsg);

    const assistantMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text: "",
      sources: [],
    };
    pushMessage(assistantMsg);

    setIsStreaming(true);
    setLoadingPhase("Searching...");

    try {
      await streamResponse({
        question: userText,
        onPhase: (phase) => setLoadingPhase(phase),

        onToken: (token) =>
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, text: m.text + token } : m
            )
          ),

        onSources: (sources) =>
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id ? { ...m, sources } : m
            )
          ),
      });
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? { ...m, text: m.text + "\n\n[Error fetching results]" }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
      setLoadingPhase(null);
    }
  }

  useEffect(() => {
    if (initialQuery) handleSend(initialQuery);
  }, [initialQuery]);

  return (
    <div className="flex flex-col h-screen">
      <header className="px-4 py-3 border-b bg-white">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h2 className="text-xl font-semibold">AI Chat</h2>
          <div className="flex items-center gap-3">
            <button onClick={resetChat} className="text-sm px-3 py-1 rounded bg-gray-100">
              New chat
            </button>
            <span className="text-sm text-gray-500">{isStreaming ? loadingPhase : ""}</span>
          </div>
        </div>
      </header>

      <main id="chat-scroll" className="flex-1 overflow-auto">
        <MessageList messages={messages} streaming={isStreaming} />
      </main>

      <footer className="p-4 border-t bg-white">
        <div className="max-w-4xl mx-auto">
          <ChatInput disabled={isStreaming} onSend={handleSend} />
        </div>
      </footer>
    </div>
  );
}
