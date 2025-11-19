"use client";

import ChatShell from "@/components/chat/ChatShell";

export default async function ChatPage({ searchParams }: { searchParams: Promise<any> }) {
  const params = await searchParams;
  const initial = params.q ?? "";

  return <ChatShell initialQuery={initial} />;
}
