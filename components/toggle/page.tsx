"use client";

import { useState } from "react";
import Sidebar from "@/components/sidebar/page";
import Header from "@/components/header/page";

type TogglePageProps = {
  children: React.ReactNode;
};

export default function TogglePage({ children }: TogglePageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="w-full flex gap-3">
      <Sidebar open={sidebarOpen} toggle={toggleSidebar} />
      <div className="flex-1 overflow-hidden">
        <div className="flex flex-col gap-3 w-full h-full">
          <Header open={sidebarOpen} toggle={toggleSidebar} />
          <div className="flex-1 overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}
