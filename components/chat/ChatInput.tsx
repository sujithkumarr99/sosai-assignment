"use client";

import { useEffect, useRef, useState } from "react";
import HoverButton from "@/components/ui/HoverButton";

export default function ChatInput({ onSend, disabled }: { onSend: (t: string) => void; disabled?: boolean }) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const v = text.trim();
    if (!v) return;
    onSend(v);
    setText("");
  }

  useEffect(() => {
    // keep input focused (optional)
  }, []);

  return (
    <form onSubmit={submit} className="flex gap-3">
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask anything..."
        className="flex-1 rounded-full px-4 py-3 border focus:outline-none"
      />
      <HoverButton type="submit" disabled={disabled}>
        Send
      </HoverButton>
    </form>
  );
}
