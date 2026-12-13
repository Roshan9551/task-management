const COLORS = ["#6366f1", "#a855f7", "#10b981", "#f59e0b", "#ef4444", "#0ea5e9"];

export const getProjectColor = (id = "") => {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) % COLORS.length;
  return COLORS[hash];
};

export const getProjectCode = (index) =>
  `PRJ-${String(index + 1).padStart(2, "0")}`;

export const getInitials = (member) => {
  if (!member || typeof member === "string") return "?";
  return (member.name || "?")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export const STATUS_LABELS = {
  planning: "Planning",
  active: "Active",
  on_hold: "On Hold",
  completed: "Completed",
};