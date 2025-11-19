export default function MessageItem({ msg }: any) {
  const isUser = msg.role === "user";

  return (
    <div className={`w-full flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] rounded-lg px-4 py-3 text-sm shadow 
        ${isUser ? "bg-purple-600 text-white" : "bg-gray-900 text-gray-100"}`}
      >
        <p className="whitespace-pre-wrap">{msg.text}</p>

        {msg.sources && msg.sources.length > 0 && (
          <div className="mt-3 text-xs opacity-70">
            <p>Sources:</p>
            {msg.sources.map((s: any) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                className="block underline"
              >
                {s.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
