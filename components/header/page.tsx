'use client';
import { DoorClosed, DoorOpen } from "lucide-react";
import React from "react";

interface HeaderProps {
  open: boolean;
  toggle: () => void;
}

const Header = ({ open, toggle }: HeaderProps) => {

  return (
    <div className="h-14 w-ful rounded-sm p-4 flex items-center justify-between glass">
      <p className="font-valorant font-bold text-2xl">REMANTH</p>
      <button
        onClick={toggle}
        className="text-white p-1 md:hidden"
        aria-label="Toggle sidebar"
      >
        {open ? <DoorClosed size={20} /> : <DoorOpen size={20} />}
      </button>
    </div>
  );
};

export default Header;
