"use client";
import { Phone, PhoneCall, Timer, CheckCircle2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import MetricCard from "@/components/MetricCard";
import { summaryMetrics, callVolume, recentCalls, callsByCampaign, peakHours } from "@/lib/mockData";

const statusColor: Record<string, string> = {
  answered: "bg-brand-light text-brand",
  missed: "bg-blue-50 text-blue-700",
  failed: "bg-slate-100 text-slate-600",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Calls Today" value={summaryMetrics.totalCallsToday} icon={Phone} hint="+12% vs yesterday" />
        <MetricCard label="Active Calls" value={summaryMetrics.activeCalls} icon={PhoneCall} hint="Live now" />
        <MetricCard label="Avg Call Duration" value={summaryMetrics.avgDuration} icon={Timer} />
        <MetricCard label="Success Rate" value={summaryMetrics.successRate} icon={CheckCircle2} hint="Answered / total" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Call Volume — Last 7 days</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="calls" stroke="#1a73e8" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold mb-4">Calls by Campaign</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={callsByCampaign}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="campaign" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Bar dataKey="calls" fill="#1a73e8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-semibold mb-4">Recent Calls</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-2">Student</th>
                  <th className="py-2">Number</th>
                  <th className="py-2">Duration</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentCalls.map((c) => (
                  <tr key={c.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 font-medium">{c.name}</td>
                    <td className="py-3 text-slate-600">{c.number}</td>
                    <td className="py-3">{c.duration}</td>
                    <td className="py-3"><span className={`badge ${statusColor[c.status]}`}>{c.status}</span></td>
                    <td className="py-3 text-slate-500">{c.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold mb-4">Peak Hours Heatmap</h2>
          <div className="space-y-1">
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, di) => (
              <div key={d} className="flex items-center gap-2">
                <span className="w-8 text-xs text-slate-500">{d}</span>
                <div className="flex gap-1 flex-1">
                  {peakHours[di].map((v, hi) => {
                    const opacity = 0.1 + (v / 100) * 0.9;
                    return <div key={hi} className="h-5 flex-1 rounded" style={{ backgroundColor: `rgba(26, 115, 232, ${opacity})` }} />;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
