import { createLucideIcon } from "lucide-react";

// Road seen in perspective, for the Roads & Safety symbol in the current captured references.
export const RoadIcon = createLucideIcon("road", [
  ["path", { d: "M9 3 4 21", key: "left" }],
  ["path", { d: "m15 3 5 18", key: "right" }],
  ["path", { d: "M12 4v3", key: "dash-1" }],
  ["path", { d: "M12 10.5v3", key: "dash-2" }],
  ["path", { d: "M12 17v4", key: "dash-3" }],
]);
