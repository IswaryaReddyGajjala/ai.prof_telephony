"use client";
import { useState } from "react";
import { Plus, Play, Pause, Trash2 } from "lucide-react";
import { campaigns, CampaignStatus } from "@/lib/mockData";
import CreateCampaignModal from "@/components/CreateCampaignModal";

const badgeColor: Record<CampaignStatus, string> = {
  Active: "bg-brand-light text-brand",
  Paused: "bg-blue-50 text-blue-700",
  Completed: "bg-slate-100 text-slate-600",
};

export default function CampaignsPage() {
  const [filter, setFilter] = useState<"All" | CampaignStatus>("All");
  const [open, setOpen] = useState(false);
  const list = campaigns.filter((c) => filter === "All" || c.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["All", "Active", "Paused", "Completed"] as const).map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`btn-ghost ${filter === s ? "bg-brand text-white border-brand hover:bg-brand-dark" : ""}`}>{s}</button>
          ))}
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary"><Plus size={16} /> Create Campaign</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map((c) => (
          <div key={c.id} className="card p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-slate-500">{c.id}</div>
              </div>
              <span className={`badge ${badgeColor[c.status]}`}>{c.status}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm mt-4">
              <div><div className="text-slate-500 text-xs">Students</div><div className="font-semibold">{c.contacts}</div></div>
              <div><div className="text-slate-500 text-xs">Calls</div><div className="font-semibold">{c.calls}</div></div>
              <div><div className="text-slate-500 text-xs">Success</div><div className="font-semibold">{c.success}%</div></div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-500 mb-1"><span>Progress</span><span>{c.progress}%</span></div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-brand" style={{ width: `${c.progress}%` }} /></div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="btn-ghost flex-1"><Play size={14} /> Start</button>
              <button className="btn-ghost flex-1"><Pause size={14} /> Pause</button>
              <button className="btn-ghost text-slate-500"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      <CreateCampaignModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
