import { DateTime } from "luxon";

export const calculateTimeLeft = () => {
  const targetDate = DateTime.fromISO("2024-09-28T00:00:00", { zone: 'UTC' });
  const now = DateTime.local();
  const diff = targetDate.diff(now, ["days", "hours", "minutes", "seconds"]);

  return {
    days: diff.days,
    hours: diff.hours,
    minutes: diff.minutes,
    seconds: Math.floor(diff.seconds),
  };
};