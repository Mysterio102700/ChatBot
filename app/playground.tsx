"use client";
import { SendHorizontal } from "lucide-react";
import React, { useState } from "react";

const Playground = () => {
  const [input, setInput] = useState<string>("");
  const [message, setMessage] = useState<string[]>([]);

  const sendInput = () => {
    setMessage([...message, input]);
    setInput("");
  };

  return (
    <div className="w-full h-full flex flex-col items-center  rounded-sm p-4 glass">
      <div className="flex flex-col h-full overflow-auto w-4/5">{message.map((msg,index) => (
        <p key={index} className="text-white">{msg}</p> 
      ))}</div>
      <div className="flex flex-col items-center w-full p-2">
        <div className="w-1/2 flex relative">
          <input
            type="text"
            className="w-full p-3 border border-white"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <SendHorizontal
            className="absolute right-3 top-3"
            onClick={sendInput}
          />
        </div>
      </div>
    </div>
  );
};

export default Playground;
