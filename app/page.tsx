import { ArrowUpRight, BriefcaseBusiness as Linkedin, CodeXml as Github, Mail, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Academic } from "@/components/sections/Academic";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";
import Image from "next/image";

export default function Home() {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Projects />
      <section className="section about shell" id="sobre">
        <SectionTitle eyebrow="02 / PERFIL" title="Engenharia de ponta a ponta." />
        <div className="about-grid"><p>{profile.about}</p><aside><span>FORMAÇÃO</span><strong>Bacharelado em Engenharia de Computação</strong><p>Universidade Tecnológica Federal do Paraná — UTFPR</p><small>Conclusão em 2026 · Pato Branco — PR</small></aside></div>
      </section>
      <Experience />
      <Academic />
      <Skills />
      <section className="contact-section" id="contato"><div className="shell contact-grid">
        <div><p className="eyebrow">06 / CONTATO</p><h2>Vamos construir<br />algo que funcione<br /><em>no mundo real?</em></h2></div>
        <div className="contact-links">
          <a href={profile.links.resume} download><ArrowUpRight size={20}/><span><small>CURRÍCULO</small>Baixar currículo em PDF</span></a>
          <a href={`mailto:${profile.email}`}><Mail size={20}/><span><small>E-MAIL</small>{profile.email}</span><ArrowUpRight size={18}/></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/><span><small>LINKEDIN</small>/in/luizkramer</span><ArrowUpRight size={18}/></a>
          <a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={20}/><span><small>GITHUB</small>/LuizKramer</span><ArrowUpRight size={18}/></a>
          <p><MapPin size={20}/>{profile.location}</p>
        </div>
      </div></section>
    </main>
    <footer className="footer shell"><Image className="footer-logo" src="/logo-lk-mark.webp" alt="Luiz Kramer" width={192} height={128}/><p>© {new Date().getFullYear()} Luiz Kramer</p><a href="#inicio">Voltar ao topo ↑</a></footer>
  </>;
}
