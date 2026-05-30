"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Megaphone, Radio, History, Menu, X, GraduationCap } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/live-monitoring", label: "Live Monitoring", icon: Radio },
  { href: "/interaction-history", label: "Interaction History", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden fixed top-3 left-3 z-50 p-2 rounded-lg bg-brand text-white"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      <aside
        className={`bg-white text-slate-700 w-64 shrink-0 fixed md:static inset-y-0 left-0 z-40 border-r border-slate-200 transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="px-5 py-5 flex items-center gap-2 border-b border-slate-200">
          <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <div className="font-semibold text-slate-900">EduConnect</div>
            <div className="text-xs text-slate-500">Student Engagement</div>
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  active ? "bg-brand text-white" : "text-slate-600 hover:bg-brand-light hover:text-brand"
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
