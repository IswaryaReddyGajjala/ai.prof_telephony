"use client";
import { useEffect, useState } from "react";
import { CircleDot, PhoneCall, Clock, ListOrdered, Headphones } from "lucide-react";
import { liveCalls as initial } from "@/lib/mockData";
import HumanConnectPanel from "@/components/HumanConnectPanel";

const statusColor: Record<string, string> = {
  "In Progress": "bg-brand-light text-brand",
  "On Hold": "bg-blue-50 text-blue-700",
  "Wrapping": "bg-slate-100 text-slate-600",
};

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
}

export default function LiveMonitoringPage() {
  const [tick, setTick] = useState(0);
  const [calls, setCalls] = useState(initial);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCalls((cs) => cs.map((c) => ({ ...c, status: Math.random() > 0.7 ? ["In Progress","On Hold","Wrapping"][Math.floor(Math.random()*3)] : c.status })));
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Calls", value: calls.length, icon: PhoneCall },
          { label: "Agent Status", value: "Online", icon: CircleDot },
          { label: "Calls in Queue", value: 5, icon: ListOrdered },
          { label: "Avg Wait Time", value: "00:38", icon: Clock },
        ].map((s) => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center"><s.icon size={18} /></div>
            <div><div className="text-xs text-slate-500">{s.label}</div><div className="font-semibold text-lg">{s.value}</div></div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Live Active Calls</h2>
          <span className="text-xs text-slate-500">Auto-refresh: 5s</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500 border-b border-slate-200">
              <tr><th className="py-2">Agent</th><th>Caller</th><th>Duration</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {calls.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 font-medium">{c.agent}</td>
                  <td>{c.number}</td>
                  <td><span className="font-mono">{fmt(Date.now() - c.startedAt)}</span></td>
                  <td><span className={`badge ${statusColor[c.status]}`}>{c.status}</span></td>
                  <td className="text-right">
                    <button onClick={() => setSelected(c)} className="btn-primary"><Headphones size={14} /> Join Call</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <HumanConnectPanel call={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
