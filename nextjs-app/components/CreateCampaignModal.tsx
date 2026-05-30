"use client";
import { useState } from "react";
import { X, Check, ChevronLeft, ChevronRight, Upload, Search, RefreshCw, Globe, Phone, MessageSquare, BookOpen, Zap, Calendar, Users } from "lucide-react";

type Props = { open: boolean; onClose: () => void };

const steps = [
  { n: 1, title: "Student Group", sub: "Select target students" },
  { n: 2, title: "Communication", sub: "Choose channels" },
  { n: 3, title: "Messages", sub: "Create content" },
  { n: 4, title: "Schedule", sub: "Set timing" },
  { n: 5, title: "Review", sub: "Confirm & launch" },
];

export default function CreateCampaignModal({ open, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [channel, setChannel] = useState<"web" | "voice" | "sms">("voice");
  const [timing, setTiming] = useState<"immediate" | "later" | "recurring">("immediate");
  const [name, setName] = useState("");
  const [intention, setIntention] = useState("");
  const [resources, setResources] = useState<{ url: string; desc: string }[]>([]);
  const [resUrl, setResUrl] = useState("");
  const [resDesc, setResDesc] = useState("");

  if (!open) return null;
  const pct = (step / 5) * 100;

  const next = () => setStep((s) => Math.min(5, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/30 flex items-start md:items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-xl my-4 border border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Create Campaign</h2>
              <p className="text-sm text-slate-500">Set up a new student outreach campaign</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-brand-light"><X size={18} /></button>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex-1 h-1.5 bg-brand-light rounded-full overflow-hidden">
              <div className="h-full bg-brand transition-all" style={{ width: `${pct}%` }} />
            </div>
            <span className="ml-3 text-sm text-slate-500">{pct}% Complete</span>
          </div>
          <div className="flex justify-between mt-5">
            {steps.map((s) => {
              const done = step > s.n;
              const active = step === s.n;
              return (
                <div key={s.n} className="flex flex-col items-center text-center flex-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold ${
                    done ? "bg-brand text-white" : active ? "bg-brand/10 text-brand border-2 border-brand" : "bg-slate-100 text-slate-400"
                  }`}>
                    {done ? <Check size={16} /> : s.n}
                  </div>
                  <div className={`text-xs font-medium mt-2 ${active || done ? "text-brand" : "text-slate-400"}`}>{s.title}</div>
                  <div className="text-[11px] text-slate-400">{s.sub}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-5">
          {step === 1 && (
            <>
              <section className="card p-5">
                <h3 className="font-semibold text-lg">Campaign Details</h3>
                <p className="text-sm text-slate-500 mb-4">Give your campaign a name and select the target audience</p>
                <label className="block text-sm font-medium mb-1">Campaign Name</label>
                <input className="input mb-4" placeholder="e.g., Admissions Outreach Q1" value={name} onChange={(e) => setName(e.target.value)} />
                <label className="block text-sm font-medium mb-1">Campaign Intention</label>
                <textarea className="input min-h-[100px]" placeholder="Describe the goal of this campaign..." value={intention} onChange={(e) => setIntention(e.target.value)} />
              </section>

              <section className="card p-5">
                <h3 className="font-semibold text-lg">Student Filters</h3>
                <p className="text-sm text-slate-500 mb-4">Filter students by program and demographics for this campaign</p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <button className="btn-ghost">Undergraduate</button>
                  <button className="btn-ghost">Postgraduate</button>
                  <button className="btn-ghost">Alumni</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-1">Program</label>
                    <select className="input"><option>All programs</option><option>Engineering</option><option>Business</option><option>Arts</option><option>Sciences</option></select>
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Year</label>
                    <div className="flex gap-2"><input className="input" placeholder="From" /><input className="input" placeholder="To" /></div>
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Enrollment Status</label>
                    <select className="input"><option>All Students</option><option>Prospective</option><option>Enrolled</option><option>Alumni</option></select>
                  </div>
                </div>
              </section>

              <section className="card p-5">
                <h3 className="font-semibold text-lg">Upload Student List</h3>
                <p className="text-sm text-slate-500 mb-4">Upload an Excel or CSV file with student data</p>
                <div className="border-2 border-dashed border-brand/40 rounded-lg p-8 text-center bg-brand-light/40">
                  <Upload className="mx-auto text-brand mb-2" />
                  <div className="font-medium">Drag and drop your file here</div>
                  <div className="text-sm text-slate-500">or click to browse</div>
                  <div className="flex justify-center gap-2 mt-3">
                    <span className="badge bg-white text-slate-600 border border-slate-200">Excel (.xlsx, .xls)</span>
                    <span className="badge bg-white text-slate-600 border border-slate-200">CSV (.csv)</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-2">Maximum file size: 10MB</div>
                </div>
              </section>

              <section className="card p-5">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <div>
                    <h3 className="font-semibold text-lg">Available Students</h3>
                    <p className="text-sm text-slate-500">Students from filters and uploads (0 selected)</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 text-slate-400" size={16} />
                      <input className="input pl-8" placeholder="Search students by name..." />
                    </div>
                    <button className="btn-ghost"><RefreshCw size={14} /> Refresh List</button>
                  </div>
                </div>
                <table className="w-full text-sm">
                  <thead className="text-left text-slate-500 border-b border-slate-200">
                    <tr><th className="py-2"><input type="checkbox" /></th><th>Name</th><th>Program</th><th>Year</th><th>Email</th><th>Phone Number</th></tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-100"><td className="py-3"><input type="checkbox" /></td><td>Ricky</td><td>Engineering</td><td>2nd</td><td>ricky@uni.edu</td><td>917075690330</td></tr>
                  </tbody>
                </table>
                <div className="mt-4 p-3 bg-brand-light/40 rounded-lg flex items-center gap-2 text-sm">
                  <Users size={16} className="text-brand" /> <span>Target Students:</span>
                  <span className="ml-auto px-3 py-0.5 bg-white border border-brand/30 text-brand rounded-full font-semibold">0</span>
                </div>
              </section>
            </>
          )}

          {step === 2 && (
            <section>
              <h3 className="font-semibold text-xl text-center">Choose Communication Channel</h3>
              <p className="text-center text-slate-500 mb-6">Select how you want to reach your target students</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: "web", icon: Globe, title: "Web-based Call", desc: "Real-time voice calls via web dashboard (Coming Soon)", benefits: ["Instant connection", "No telephony costs", "Rich visual context", "High audio quality"] },
                  { id: "voice", icon: Phone, title: "Voice Calls", desc: "Automated voice calls with personalized messages", benefits: ["Higher engagement rates", "Personal touch", "Can handle complex information", "Immediate feedback possible"] },
                  { id: "sms", icon: MessageSquare, title: "SMS Messages", desc: "Text messages sent directly to student mobile phones (Coming Soon)", benefits: ["High open rates (98%)", "Quick delivery", "Easy to track", "Character limit considerations"] },
                ].map((c) => {
                  const active = channel === c.id;
                  return (
                    <button key={c.id} onClick={() => setChannel(c.id as any)} className={`text-left card p-5 transition ${active ? "ring-2 ring-brand border-brand" : ""}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2"><div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center"><c.icon size={18} /></div><span className="font-semibold">{c.title}</span></div>
                        {active && <Check className="text-brand" size={18} />}
                      </div>
                      <p className="text-sm text-slate-500 mb-3">{c.desc}</p>
                      <div className="text-brand text-sm font-medium mb-1">Benefits</div>
                      <ul className="text-sm space-y-1">{c.benefits.map((b) => <li key={b} className="flex gap-2 text-slate-600"><Check size={14} className="text-brand mt-0.5" /> {b}</li>)}</ul>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 card p-4 bg-brand-light/50 border-brand/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white text-brand flex items-center justify-center"><Users size={18} /></div>
                <div><div className="font-semibold">{channel === "voice" ? "Voice Calls" : channel === "web" ? "Web-based Call" : "SMS Messages"} Selected</div><div className="text-sm text-slate-500">Ready to reach your students</div></div>
              </div>
            </section>
          )}

          {step === 3 && (
            <>
              <div className="text-center">
                <h3 className="font-semibold text-xl">Agent Education Resources</h3>
                <p className="text-slate-500">Add resources to educate the AI agent for voice interactions</p>
              </div>
              <section className="card p-5">
                <div className="flex items-center gap-2 mb-1"><BookOpen size={20} className="text-brand" /><h4 className="font-semibold text-lg">Knowledge Base</h4></div>
                <p className="text-sm text-slate-500 mb-4">Add resources to educate the AI agent about your campaign topic. These resources help provide accurate information during student interactions.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="font-medium text-sm mb-2">Suggested Resources</div>
                    <div className="space-y-2">
                      {[
                        { t: "University Admissions Handbook - Programs, deadlines & eligibility", u: "https://example.edu/admissions/handbook" },
                        { t: "Scholarship & Financial Aid Guide", u: "https://example.edu/financial-aid" },
                        { t: "Course Catalog & Curriculum Overview", u: "https://example.edu/catalog" },
                      ].map((r) => (
                        <button key={r.u} onClick={() => setResources((p) => [...p, { url: r.u, desc: r.t }])} className="w-full text-left card p-3 flex items-start gap-2 hover:bg-brand-light/40">
                          <Globe size={16} className="text-brand mt-1" />
                          <div className="flex-1"><div className="font-medium text-sm">{r.t}</div><div className="text-xs text-slate-500 truncate">{r.u}</div></div>
                          <span className="text-slate-400">+</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-sm mb-2">Add Custom Resource</div>
                    <label className="block text-sm mb-1">Resource URL *</label>
                    <input className="input mb-3" placeholder="https://example.com/resource" value={resUrl} onChange={(e) => setResUrl(e.target.value)} />
                    <label className="block text-sm mb-1">Description (Optional)</label>
                    <input className="input mb-3" placeholder="Brief description of the resource" value={resDesc} onChange={(e) => setResDesc(e.target.value)} />
                    <button onClick={() => { if (resUrl) { setResources((p) => [...p, { url: resUrl, desc: resDesc }]); setResUrl(""); setResDesc(""); } }} className="w-full bg-brand hover:bg-brand-dark text-white py-2.5 rounded-lg font-medium">+ Add Resource</button>
                    {resources.length > 0 && <div className="mt-3 text-xs text-slate-500">{resources.length} resource(s) added</div>}
                  </div>
                </div>
              </section>
            </>
          )}

          {step === 4 && (
            <>
              <div className="text-center">
                <h3 className="font-semibold text-xl">Schedule Your Campaign</h3>
                <p className="text-slate-500">Choose when to send your messages to your students</p>
              </div>
              <section className="card p-5">
                <h4 className="font-semibold text-lg">Campaign Timing</h4>
                <p className="text-sm text-slate-500 mb-4">Select how you want to schedule your campaign delivery</p>
                <div className="space-y-3">
                  {[
                    { id: "immediate", icon: Zap, title: "Send Immediately", desc: "Start sending messages right after campaign creation", chip: "Within 5 minutes" },
                    { id: "later", icon: Calendar, title: "Schedule for Later", desc: "Choose a specific date and time to start the campaign", chip: "At scheduled time" },
                    { id: "recurring", icon: RefreshCw, title: "Recurring Campaign", desc: "Set up a campaign that runs on a regular schedule", chip: "Coming Soon", disabled: true },
                  ].map((t) => {
                    const active = timing === t.id;
                    return (
                      <button key={t.id} disabled={t.disabled} onClick={() => setTiming(t.id as any)} className={`w-full text-left card p-4 flex items-center gap-3 ${active ? "ring-2 ring-brand bg-brand-light/40" : ""} ${t.disabled ? "opacity-60 cursor-not-allowed" : ""}`}>
                        <input type="radio" checked={active} readOnly className="accent-brand" />
                        <div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center"><t.icon size={18} /></div>
                        <div className="flex-1"><div className="font-semibold">{t.title}</div><div className="text-sm text-slate-500">{t.desc}</div></div>
                        <span className="badge bg-brand text-white">{t.chip}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="card p-5">
                <h4 className="font-semibold text-lg mb-4">Schedule Configuration</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="block text-sm mb-1">Timezone</label><input className="input" defaultValue="Europe/London" /><div className="text-xs text-brand mt-1">✦ Auto-detected</div></div>
                  <div><label className="block text-sm mb-1">Language</label><input className="input" defaultValue="English (English)" /><div className="text-xs text-brand mt-1">✦ Auto-detected</div></div>
                  <div><label className="block text-sm mb-1">Campaign End Date</label><input type="date" className="input" /></div>
                  <div><label className="block text-sm mb-1">End Time</label><input type="time" className="input" defaultValue="17:00" /></div>
                </div>
              </section>

              <section className="card p-5">
                <h4 className="font-semibold text-lg">Calling Window (Campus Hours)</h4>
                <p className="text-sm text-slate-500 mb-4">Set the hours during which students can be contacted (24-hour format)</p>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm mb-1">Start Hour</label><input type="time" className="input" defaultValue="09:00" /></div>
                  <div><label className="block text-sm mb-1">End Hour</label><input type="time" className="input" defaultValue="18:00" /></div>
                </div>
                <div className="text-xs text-slate-500 mt-2">Recommended: 9 AM - 6 PM for better response rates</div>
              </section>

              <section className="card p-5">
                <h4 className="font-semibold text-lg mb-3">Campaign Summary</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="p-3 bg-brand-light/40 rounded-lg"><div className="text-slate-500">Target Students</div><div className="font-semibold text-lg">1</div></div>
                  <div className="p-3 bg-brand-light/40 rounded-lg"><div className="text-slate-500">Channel</div><div className="font-semibold text-lg capitalize">{channel}</div></div>
                  <div className="p-3 bg-brand-light/40 rounded-lg"><div className="text-slate-500">Estimated Duration</div><div className="font-semibold text-lg">~1m</div></div>
                </div>
                <div className="mt-3 text-sm text-slate-600">Campaign will start {timing === "immediate" ? "immediately after creation" : "at the scheduled time"}. Make sure all settings are correct.</div>
              </section>
            </>
          )}

          {step === 5 && (
            <section className="card p-6 space-y-3">
              <h3 className="font-semibold text-lg">Review & Launch</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><div className="text-slate-500">Campaign Name</div><div className="font-medium">{name || "—"}</div></div>
                <div><div className="text-slate-500">Channel</div><div className="font-medium capitalize">{channel}</div></div>
                <div><div className="text-slate-500">Timing</div><div className="font-medium capitalize">{timing}</div></div>
                <div><div className="text-slate-500">Resources</div><div className="font-medium">{resources.length}</div></div>
              </div>
              <p className="text-sm text-slate-500">Click Launch to create this campaign with the settings above.</p>
            </section>
          )}
        </div>

        <div className="p-5 border-t border-slate-100 flex justify-between">
          <button onClick={back} disabled={step === 1} className="btn-ghost disabled:opacity-50"><ChevronLeft size={16} /> Back</button>
          {step < 5 ? (
            <button onClick={next} className="btn-primary">
              {step === 1 ? "Next: Choose Channel" : step === 2 ? "Next: Create Messages" : step === 3 ? "Next: Schedule Campaign" : "Next: Review"}
              <ChevronRight size={16} />
            </button>
          ) : (
            <button onClick={onClose} className="btn-primary">Launch Campaign</button>
          )}
        </div>
      </div>
    </div>
  );
}
