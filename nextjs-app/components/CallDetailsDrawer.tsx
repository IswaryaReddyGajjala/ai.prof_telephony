"use client";
import { X, Play } from "lucide-react";

export default function CallDetailsDrawer({ call, onClose }: { call: any; onClose: () => void }) {
  if (!call) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-slate-900/30" onClick={onClose} />
      <aside className="w-full max-w-md bg-white h-full overflow-y-auto shadow-xl">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Call Details</h3>
            <p className="text-xs text-slate-500">{call.id}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-brand-light"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div><div className="text-slate-500">Phone</div><div className="font-medium">{call.phone}</div></div>
            <div><div className="text-slate-500">Direction</div><div className="font-medium capitalize">{call.direction}</div></div>
            <div><div className="text-slate-500">Date</div><div className="font-medium">{call.date}</div></div>
            <div><div className="text-slate-500">Status</div><div className="font-medium capitalize">{call.status}</div></div>
            <div><div className="text-slate-500">Start Time</div><div className="font-medium">{call.startTime}</div></div>
            <div><div className="text-slate-500">End Time</div><div className="font-medium">{call.endTime}</div></div>
            <div><div className="text-slate-500">Total Time</div><div className="font-medium">{call.duration}</div></div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Timeline</h4>
            <ol className="space-y-2 border-l-2 border-brand/30 pl-4">
              <li><div className="text-xs text-slate-400">{call.date} {call.startTime}</div>Call initiated</li>
              <li><div className="text-xs text-slate-400">+00:04</div>Connected to agent</li>
              <li><div className="text-xs text-slate-400">+02:18</div>Confirmation captured</li>
              <li><div className="text-xs text-slate-400">{call.date} {call.endTime}</div>Call ended</li>
            </ol>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Notes</h4>
            <textarea className="input min-h-[80px]" placeholder="Add notes..." />
          </div>

          <div>
            <h4 className="font-semibold mb-2">Transcript</h4>
            <div className="card p-3 text-slate-500 italic">Transcript will be available shortly…</div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Tags</h4>
            <div className="flex gap-2 flex-wrap">
              {["follow-up", "admissions", "confirmed"].map((t) => <span key={t} className="badge bg-brand/10 text-brand">{t}</span>)}
            </div>
          </div>

          <button className="btn-primary w-full justify-center"><Play size={14} /> Play Recording</button>
        </div>
      </aside>
    </div>
  );
}
