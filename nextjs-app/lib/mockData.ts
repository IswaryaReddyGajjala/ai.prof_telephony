export type CallStatus = "answered" | "missed" | "failed";
export type CallDirection = "inbound" | "outbound";

export const AGENT_NAME = "AI Agent";

export const summaryMetrics = {
  totalCallsToday: 1284,
  activeCalls: 23,
  avgDuration: "3m 42s",
  successRate: "87.4%",
};

export const callVolume = [
  { day: "Mon", calls: 220 },
  { day: "Tue", calls: 310 },
  { day: "Wed", calls: 280 },
  { day: "Thu", calls: 360 },
  { day: "Fri", calls: 420 },
  { day: "Sat", calls: 190 },
  { day: "Sun", calls: 245 },
];

export const recentCalls = [
  { id: "C-1001", name: "Ricky Adams", number: "+1 917 569 0330", duration: "4m 12s", status: "answered" as CallStatus, time: "10:42 AM" },
  { id: "C-1002", name: "Sara Khan", number: "+1 415 222 1190", duration: "0m 00s", status: "missed" as CallStatus, time: "10:35 AM" },
  { id: "C-1003", name: "Liam Patel", number: "+44 20 7946 0958", duration: "6m 03s", status: "answered" as CallStatus, time: "10:28 AM" },
  { id: "C-1004", name: "Emma Chen", number: "+1 646 555 0142", duration: "1m 18s", status: "failed" as CallStatus, time: "10:15 AM" },
  { id: "C-1005", name: "Noah Brown", number: "+1 312 555 7788", duration: "2m 55s", status: "answered" as CallStatus, time: "10:02 AM" },
];

export const callsByCampaign = [
  { campaign: "Admissions", calls: 142 },
  { campaign: "Enrollment", calls: 118 },
  { campaign: "Fee Reminder", calls: 96 },
  { campaign: "Alumni", calls: 74 },
];

export const peakHours = Array.from({ length: 7 }, (_, d) =>
  Array.from({ length: 12 }, (_, h) => Math.floor(Math.random() * 100))
);

export type CampaignStatus = "Active" | "Paused" | "Completed";
export const campaigns = [
  { id: "CAM-01", name: "Admissions Outreach Q1", status: "Active" as CampaignStatus, contacts: 1240, calls: 870, success: 78, progress: 70 },
  { id: "CAM-02", name: "Enrollment Confirmation", status: "Active" as CampaignStatus, contacts: 540, calls: 320, success: 84, progress: 59 },
  { id: "CAM-03", name: "Fee Payment Reminder", status: "Paused" as CampaignStatus, contacts: 980, calls: 412, success: 71, progress: 42 },
  { id: "CAM-04", name: "Alumni Engagement", status: "Completed" as CampaignStatus, contacts: 320, calls: 320, success: 92, progress: 100 },
];

export const liveCalls = [
  { id: "L-2001", agent: AGENT_NAME, number: "+1 415 222 1190", startedAt: Date.now() - 84_000, status: "In Progress" },
  { id: "L-2002", agent: AGENT_NAME, number: "+1 646 555 0142", startedAt: Date.now() - 23_000, status: "On Hold" },
  { id: "L-2003", agent: AGENT_NAME, number: "+44 20 7946 0958", startedAt: Date.now() - 142_000, status: "Wrapping" },
  { id: "L-2004", agent: AGENT_NAME, number: "+1 312 555 7788", startedAt: Date.now() - 9_000, status: "In Progress" },
];

// Helper to compute end time and total time from start time + duration string
function addDuration(timeStr: string, durationStr: string): string {
  const [h, m] = timeStr.split(":").map(Number);
  const match = durationStr.match(/(\d+)m\s*(\d+)s/);
  if (!match) return timeStr;
  const addMins = parseInt(match[1]);
  const addSecs = parseInt(match[2]);
  const totalSecs = h * 3600 + m * 60 + addSecs + addMins * 60;
  const eh = Math.floor(totalSecs / 3600) % 24;
  const em = Math.floor((totalSecs % 3600) / 60);
  return `${String(eh).padStart(2, "0")}:${String(em).padStart(2, "0")}`;
}

const durations = ["1m 10s", "2m 30s", "3m 45s", "4m 12s", "5m 20s", "6m 03s", "0m 45s"];
const startTimes = ["09:10", "09:35", "10:02", "10:15", "10:28", "10:35", "10:42", "11:00", "11:18", "11:30", "11:47", "12:05"];

export const interactionHistory = Array.from({ length: 32 }, (_, i) => {
  const duration = durations[i % durations.length];
  const startTime = startTimes[i % startTimes.length];
  const endTime = addDuration(startTime, duration);
  const dateBase = `2026-05-${String(1 + (i % 28)).padStart(2, "0")}`;
  return {
    id: `H-${3000 + i}`,
    phone: ["+1 917 569 0330", "+1 415 222 1190", "+44 20 7946 0958", "+1 646 555 0142", "+1 312 555 7788"][i % 5],
    direction: (["inbound", "outbound"] as CallDirection[])[i % 2],
    duration,
    startTime,
    endTime,
    date: dateBase,
    status: (["answered", "missed", "failed"] as CallStatus[])[i % 3],
  };
});
