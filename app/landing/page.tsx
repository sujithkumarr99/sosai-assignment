// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import HoverButton from "@/components/ui/HoverButton";

// /*
//  Example background image saved by you — using the uploaded file path.
//  The developer/system will transform this local path into a usable URL in your env:
//  /mnt/data/605d5595-7365-4b6a-b863-d6a46d85b667.png
// */
// const uploadedBackground = "/mnt/data/605d5595-7365-4b6a-b863-d6a46d85b667.png";

// export default function Landing() {
//   const router = useRouter();
//   const [q, setQ] = useState("");

//   function onSearch(e?: React.FormEvent) {
//     e?.preventDefault();
//     const query = q.trim();
//     if (!query) return;
//     // route to chat with query as initial question
//     router.push(`/chat?q=${encodeURIComponent(query)}`);
//   }

//   return (
//     <main
//       className="min-h-screen flex items-center justify-center relative overflow-hidden"
//       style={{
//          backgroundImage: "url('/banner.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
//       <div className="max-w-4xl relative z-10 text-center px-6 py-24">
//         <h1 className="text-5xl sm:text-6xl font-extrabold text-white drop-shadow-lg">
//           Clean AI Chat, instant answers
//         </h1>
//         <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
//           Ask multiple questions, get streaming, sourced answers — just like Perplexity.
//         </p>

//         <form
//           onSubmit={onSearch}
//           className="mt-10 flex gap-3 items-center justify-center"
//         >
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Ask: list of top 10 singers, give table"
//             className="w-full max-w-xl rounded-full px-5 py-3 text-black focus:outline-none shadow-sm"
//           />
//           <HoverButton type="submit">Ask</HoverButton>
//         </form>

//         <div className="mt-8 flex gap-3 justify-center">
//           <button
//             onClick={() => router.push("/chat")}
//             className="text-sm text-white/90 underline"
//           >
//             Open Chat
//           </button>
//         </div>
//       </div>
//     </main>
//   );
// }
