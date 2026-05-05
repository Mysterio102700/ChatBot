"use client";
import { DoorClosed, DoorOpen, Plus } from "lucide-react";
import React, { useState } from "react";

const history = [
  { id: 1, title: "Chat with AI about React" },
  { id: 2, title: "Discuss Next.js features" },
  { id: 3, title: "Ask about JavaScript best practices" },
];

const Sidebar = () => {
  const [open, setopen] = useState(true);

  const toggle = () => {
    setopen(!open);
  };
  return (
    <div
      className={`${open ? "w-64" : "w-14"} max-h-ful flex flex-col p-2 rounded-sm glass`}
    >
      <div className="flex justify-between items-center p-2 m-0">
        {open && <h2 className="text-white text-xl font-bold">Sidebar</h2>}
        <button
          onClick={toggle}
          className="text-white p-1"
          aria-label="Toggle sidebar"
        >
          {open ? <DoorClosed size={20} /> : <DoorOpen size={20} />}
        </button>
      </div>

      {open && (
        <div className="">
          <ul className="list-none p-0 m-0 flex flex-col gap-3 px-2">
            <li className="rounded bg-lime-200 p-4 text-gray-900">
              <div className="flex gap-2 justify-center items-center">
                {" "}
                <Plus /> New Chat
              </div>
            </li>
            {history.map((item) => (
              <li
                key={item.id}
                className="rounded bg-black px-4 py-3 text-white truncate cursor-pointer"
              >
                {item.title}
              </li>
            ))}
            <li className="rounded p-4 text-white">Settings</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
