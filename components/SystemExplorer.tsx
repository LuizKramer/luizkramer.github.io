"use client";
import { useState } from "react";
import { CircuitBoard, Cpu, Radio, Cloud, PanelsTopLeft, ArrowUpRight } from "lucide-react";
const layers = [
  { name: "Hardware", icon: CircuitBoard, title: "Tudo começa no mundo real.", description: "Sensores e placas eletrônicas conectam as condições do ambiente ao sistema de monitoramento.", tools: "Sensores / PCB / aquisição", word: "SENTIR" },
  { name: "Firmware", icon: Cpu, title: "Inteligência no dispositivo.", description: "O firmware integra a leitura dos sensores, o controle dos equipamentos e a comunicação com o gateway.", tools: "Microcontroladores / controle / dados", word: "CONTROLAR" },
  { name: "Conexão", icon: Radio, title: "Do campo para a plataforma.", description: "Dispositivos se comunicam por LoRa com gateways, que conectam a operação aos serviços em nuvem via MQTT.", tools: "LoRa / gateway / MQTT", word: "CONECTAR" },
  { name: "Cloud", icon: Cloud, title: "Dados que conectam a operação.", description: "Serviços AWS integram mensagens, processamento e armazenamento para disponibilizar as informações à aplicação.", tools: "AWS IoT Core / Lambda / DynamoDB", word: "INTEGRAR" },
  { name: "Software", icon: PanelsTopLeft, title: "Informação que vira ação.", description: "Aplicações web e dashboards tornam os dados dos dispositivos acessíveis para monitoramento e controle remoto.", tools: "Next.js / React / dashboards", word: "INTERPRETAR" },
] as const;
export function SystemExplorer() {
  const [selected, setSelected] = useState(4);
  const layer = layers[selected]; const Icon = layer.icon;
  return <div className="system-explorer"><div className="explorer-top"><span>ARQUITETURA DE UM PRODUTO</span><span className="explorer-dot" aria-hidden="true"/></div>
    <div className="explorer-stage" aria-hidden="true"><div className="circuit-ring"><Icon size={54} strokeWidth={1.2}/></div><span className="stage-word">{layer.word}</span><span className="stage-index">0{selected+1} / 05</span></div>
    <div className="layer-buttons" role="group" aria-label="Explore as camadas do sistema">{layers.map((item,index)=><button key={item.name} type="button" aria-pressed={selected===index} aria-controls="layer-description" onClick={()=>setSelected(index)}><item.icon size={18} aria-hidden="true"/><span>{item.name}</span></button>)}</div>
    <div className="explorer-copy" id="layer-description" aria-live="polite" aria-atomic="true"><h2>{layer.title}</h2><p>{layer.description}</p><span className="explorer-tools">{layer.tools}</span></div>
    <a className="explorer-link" href="#projeto-piscicultura">Conheça a plataforma de piscicultura <ArrowUpRight size={16} aria-hidden="true"/></a>
  </div>;
}
