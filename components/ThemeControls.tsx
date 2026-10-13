"use client";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useRef, useState } from "react";
export function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme !== "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* Theme still works without storage. */ }
  }
  return <button type="button" className="icon-button theme-toggle" onClick={toggle} aria-label="Alternar tema claro e escuro"><Sun className="sun-icon" size={18}/><Moon className="moon-icon" size={18}/></button>;
}
export function MobileNav({ links }: { links: readonly { href: string; label: string }[] }) {
  const [open,setOpen] = useState(false); const trigger = useRef<HTMLButtonElement>(null);
  return <div className="mobile-nav" onKeyDown={event=>{if(event.key==="Escape"&&open){setOpen(false);trigger.current?.focus();}}}>
    <button ref={trigger} type="button" className="icon-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open?"Fechar menu":"Abrir menu"}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    <nav id="mobile-menu" hidden={!open} aria-label="Navegação móvel">{links.map(link=><a key={link.href} href={link.href} onClick={()=>setOpen(false)}>{link.label}</a>)}</nav>
  </div>;
}
