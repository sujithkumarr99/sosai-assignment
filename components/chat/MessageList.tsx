"use client";

import { useEffect, useRef } from "react";
import MessageItem from "./MessageItem";

export default function MessageList({ messages }: any) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={ref} className="space-y-6 p-6">
      {messages.map((m: any) => (
        <MessageItem key={m.id} msg={m} />
      ))}
    </div>
  );
}
