import { CircuitBoard, Cloud, Cpu, Database, PanelsTopLeft } from "lucide-react";
import type { Area } from "@/data/portfolio";

const icons = { hardware: CircuitBoard, firmware: Cpu, data: Database, cloud: Cloud, web: PanelsTopLeft };

export function AreaIcon({ area, size = 20 }: { area: Area; size?: number }) {
  const Icon = icons[area];
  return <Icon size={size} strokeWidth={1.55} aria-hidden="true" />;
}
