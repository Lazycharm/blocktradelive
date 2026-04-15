import { cn } from "@/lib/utils";

const badgeStyles = {
  recommended: "bg-amber-50 text-amber-700 border-amber-200",
  fast: "bg-blue-50 text-blue-700 border-blue-200",
  refill: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "non-drop": "bg-purple-50 text-purple-700 border-purple-200",
  hq: "bg-indigo-50 text-indigo-700 border-indigo-200",
  real: "bg-teal-50 text-teal-700 border-teal-200",
  new: "bg-pink-50 text-pink-700 border-pink-200",
};

const badgeLabels = {
  recommended: "Recommended",
  fast: "Fast",
  refill: "Refill",
  "non-drop": "Non-Drop",
  hq: "HQ",
  real: "Real",
  new: "New",
};

export default function ServiceBadge({ type }) {
  return (
    <span className={cn(
      "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold border uppercase tracking-wider",
      badgeStyles[type] || "bg-gray-50 text-gray-700 border-gray-200"
    )}>
      {badgeLabels[type] || type}
    </span>
  );
}