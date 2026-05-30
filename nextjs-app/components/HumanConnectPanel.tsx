"use client";
import { X, Mic, MicOff, MessageCircle, PhoneOff } from "lucide-react";
import { useState } from "react";

export default function HumanConnectPanel({ call, onClose }: { call: any; onClose: () => void }) {
  const [muted, setMuted] = useState(false);
  if (!call) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/30 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-200">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Human Connect</h3>
            <p className="text-xs text-slate-500">Barge-in or whisper to agent</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-brand-light"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="card p-4 bg-brand-light/50 border-brand/20">
            <div className="text-sm"><span className="text-slate-500">Call ID:</span> <span className="font-medium">{call.id}</span></div>
            <div className="text-sm"><span className="text-slate-500">Agent:</span> <span className="font-medium">{call.agent}</span></div>
            <div className="text-sm"><span className="text-slate-500">Caller:</span> <span className="font-medium">{call.number}</span></div>
            <div className="text-sm"><span className="text-slate-500">Status:</span> <span className="font-medium">{call.status}</span></div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => setMuted((m) => !m)} className="btn-ghost justify-center">{muted ? <MicOff size={16} /> : <Mic size={16} />} {muted ? "Unmute" : "Mute"}</button>
            <button className="btn-ghost justify-center"><MessageCircle size={16} /> Whisper</button>
            <button onClick={onClose} className="inline-flex justify-center items-center gap-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg px-3 py-2 text-sm"><PhoneOff size={16} /> End</button>
          </div>
        </div>
      </div>
    </div>
  );
}
