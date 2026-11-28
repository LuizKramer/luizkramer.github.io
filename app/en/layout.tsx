import type { ReactNode } from "react";
import { Document } from "@/components/portfolio/SiteFrame";
import "../globals.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
