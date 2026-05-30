"use client";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown } from "lucide-react";
import { useState } from "react";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/campaigns": "Campaigns",
  "/live-monitoring": "Live Monitoring",
  "/interaction-history": "Interaction History",
};

export default function Topbar() {
  const pathname = usePathname() || "";
  const title = Object.keys(titles).find((k) => pathname.startsWith(k));
  const [open, setOpen] = useState(false);
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6">
      <h1 className="text-lg font-semibold pl-10 md:pl-0">{title ? titles[title] : "Overview"}</h1>
      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-brand-light text-slate-600" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand" />
        </button>
        <div className="relative">
          <button onClick={() => setOpen(!open)} className="flex items-center gap-2 p-1 pr-2 rounded-lg hover:bg-brand-light">
            <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-sm font-semibold">CE</div>
            <span className="hidden sm:block text-sm font-medium">Charlotte E.</span>
            <ChevronDown size={14} />
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-44 card py-1 text-sm z-50">
              <a className="block px-3 py-2 hover:bg-brand-light">Profile</a>
              <a className="block px-3 py-2 hover:bg-brand-light">Settings</a>
              <a className="block px-3 py-2 hover:bg-brand-light text-brand">Sign out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
