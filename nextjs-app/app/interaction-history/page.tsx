"use client";
import { useMemo, useState } from "react";
import { Download, Play, Search, PhoneIncoming, PhoneOutgoing, X } from "lucide-react";
import { interactionHistory } from "@/lib/mockData";
import CallDetailsDrawer from "@/components/CallDetailsDrawer";

const statusColor: Record<string, string> = {
  answered: "bg-brand-light text-brand",
  missed: "bg-blue-50 text-blue-700",
  failed: "bg-slate-100 text-slate-600",
};

export default function InteractionHistoryPage() {
  const [q, setQ] = useState("");
  const [direction, setDirection] = useState<"" | "inbound" | "outbound">("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selected, setSelected] = useState<any>(null);

  const filtered = useMemo(() => interactionHistory.filter((r) =>
    (!q || r.phone.includes(q) || r.id.toLowerCase().includes(q.toLowerCase())) &&
    (!direction || r.direction === direction) &&
    (!status || r.status === status) &&
    (!from || r.date >= from) &&
    (!to || r.date <= to)
  ), [q, direction, status, from, to]);

  const exportCsv = () => {
    const headers = ["Call ID", "Phone", "Direction", "Start Time", "End Time", "Total Time", "Status", "Date"];
    const rows = filtered.map((r) => [r.id, r.phone, r.direction, r.startTime, r.endTime, r.duration, r.status, r.date]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "interactions.csv"; a.click(); URL.revokeObjectURL(url);
  };

  const hasFilters = q || direction || status || from || to;
  const clearAll = () => { setQ(""); setDirection(""); setStatus(""); setFrom(""); setTo(""); };

  return (
    <div className="space-y-5">
      {/* Filter Card */}
      <div className="card p-4 space-y-3">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition"
            placeholder="Search by phone number or Call ID..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {q && (
            <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filters row */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Call Type buttons */}
          <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg p-1">
            {([
              { id: "", label: "All" },
              { id: "inbound", label: "Inbound", icon: PhoneIncoming },
              { id: "outbound", label: "Outbound", icon: PhoneOutgoing },
            ] as const).map((opt) => {
              const active = direction === opt.id;
              const Icon = (opt as any).icon;
              return (
                <button
                  key={opt.label}
                  onClick={() => setDirection(opt.id as any)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                    active ? "bg-white text-brand shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {Icon && <Icon size={13} />} {opt.label}
                </button>
              );
            })}
          </div>

          {/* Status */}
          <select
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand bg-white transition"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            {["answered", "missed", "failed"].map((s) => (
              <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>

          {/* Date range */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-medium">From</span>
            <input
              type="date"
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand bg-white transition"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
            <span className="text-xs text-slate-400 font-medium">To</span>
            <input
              type="date"
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand bg-white transition"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          {/* Clear + Export */}
          <div className="ml-auto flex items-center gap-2">
            {hasFilters && (
              <button onClick={clearAll} className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-2 transition">
                Clear filters
              </button>
            )}
            <button onClick={exportCsv} className="btn-primary text-sm">
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Showing <span className="font-semibold text-slate-600">{filtered.length}</span> of {interactionHistory.length} records
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500 bg-brand-light text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 font-semibold">Call ID</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Direction</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Start Time</th>
                <th className="px-4 py-3 font-semibold">End Time</th>
                <th className="px-4 py-3 font-semibold">Total Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Recording</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} onClick={() => setSelected(r)} className="border-t border-slate-100 hover:bg-brand-light/40 cursor-pointer transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{r.id}</td>
                  <td className="px-4 py-3 text-slate-700">{r.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 badge ${r.direction === "inbound" ? "bg-brand-light text-brand" : "bg-blue-50 text-blue-700"}`}>
                      {r.direction === "inbound" ? <PhoneIncoming size={12} /> : <PhoneOutgoing size={12} />}
                      {r.direction}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{r.date}</td>
                  <td className="px-4 py-3 text-slate-600">{r.startTime}</td>
                  <td className="px-4 py-3 text-slate-600">{r.endTime}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">{r.duration}</td>
                  <td className="px-4 py-3"><span className={`badge ${statusColor[r.status]}`}>{r.status}</span></td>
                  <td className="px-4 py-3">
                    <button
                      className="p-1.5 rounded-full bg-brand/10 text-brand hover:bg-brand hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Play size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-slate-400">
                    <Search size={24} className="mx-auto mb-2 opacity-40" />
                    No results found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CallDetailsDrawer call={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
