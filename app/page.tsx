"use client";
import { SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type messageType = {
  role: "user" | "assistant";
  content: string;
};

const Playground = () => {
  const [input, setInput] = useState<string>("");
  const [message, setMessage] = useState<messageType[]>([
    {
      role: "assistant",
      content: "Hello 👋 I am your chatbot.",
    },
  ]);

  const sendInput = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessage((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
  };

  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current?.scrollTo({
      top:chatRef.current.scrollHeight,
      behavior:"smooth"
    })
  }, [message]);

  return (
    <div className="w-full h-full flex flex-col items-center  rounded-sm p-4 glass">
      <div
        className="flex flex-col h-full overflow-auto w-4/5 gap-3 no-scrollbar "
        ref={chatRef}
      >
        {message.map((msg, index) => (
          <div
            className={`flex flex-row ${msg.role === "user" ? "bg-amber-200 self-end" : "bg-white text-black"} p-3 w-max rounded-full`}
            key={index}
          >
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center w-full p-2">
        <form
          className="w-1/2 flex relative"
          onSubmit={(e) => {
            e.preventDefault();
            sendInput();
          }}
        >
          <input
            type="text"
            className="w-full p-3 border border-white"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                sendInput();
              }
            }}
          />
          <SendHorizontal
            className="absolute right-3 top-3"
            onClick={sendInput}
          />
        </form>
      </div>
    </div>
  );
};

export default Playground;
