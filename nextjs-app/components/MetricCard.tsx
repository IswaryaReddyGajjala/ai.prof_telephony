import { LucideIcon } from "lucide-react";

export default function MetricCard({
  label, value, icon: Icon, hint,
}: { label: string; value: string | number; icon: LucideIcon; hint?: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500">{label}</div>
          <div className="text-2xl font-semibold mt-1">{value}</div>
          {hint && <div className="text-xs text-slate-400 mt-1">{hint}</div>}
        </div>
        <div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
