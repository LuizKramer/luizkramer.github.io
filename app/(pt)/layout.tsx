import type { ReactNode } from "react";
import { Document } from "@/components/portfolio/SiteFrame";
import "../globals.css";

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <Document locale="pt">{children}</Document>;
}
