import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SystemExplorer } from "../SystemExplorer";
export function Hero() {
  return <section className="hero shell" id="inicio"><div className="hero-copy">
    <p className="availability"><span />Luiz Kramer · Engenharia de produto</p>
    <h1>Da placa<br />ao <em>produto.</em></h1>
    <p className="hero-headline">Software, hardware e nuvem.<br />Pensados como um só sistema.</p>
    <p className="hero-intro">{profile.introduction}</p>
    <div className="hero-actions"><a className="button primary" href="#projetos">Explorar projetos <ArrowDownRight size={18}/></a><a className="button secondary" href="#contato">Vamos conversar <ArrowUpRight size={18}/></a></div>
    <p className="hero-signature">Sócio-fundador da Noctua <span> / </span> Pato Branco, Brasil</p>
  </div><SystemExplorer/><div className="hero-foot"><span>DO DISPOSITIVO À EXPERIÊNCIA</span><span>Hardware · Firmware · Cloud · Web</span></div></section>;
}
