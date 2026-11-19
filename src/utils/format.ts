import { ScheduleEntry } from "../types";

/** "5m ago" / "3h ago" / "2d ago" */
export function getTimeAgo(createdAt: string): string {
  const diff = Date.now() - new Date(createdAt).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export function formatSchedule(schedule: ScheduleEntry[] | undefined): string[] {
  if (!schedule || schedule.length === 0) return ["Flexible"];
  return schedule.map((s) => `${s.date}, ${s.day} (${s.shift})`);
}

const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export const DAY_LABELS: Record<(typeof DAY_KEYS)[number], string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};
export { DAY_KEYS };
