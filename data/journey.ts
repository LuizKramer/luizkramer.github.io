import type { Milestone } from "./portfolio";

// Use YYYY for year-level evidence and YYYY-MM only when the month is documented.
export const journey: readonly Milestone[] = [
  {
    id: "robotnik", type: "outreach", period: { start: "2020-09", end: "2021-08" },
    areas: ["hardware", "firmware"],
    copy: {
      pt: {
        title: "ROBOTNIK", context: "UTFPR · Divulgação Robótica e Científica para a Comunidade", role: "Bolsista de extensão",
        description: "Desenvolvi equipamentos e participei de oficinas e demonstrações de eletrônica e robótica para aproximar a universidade da comunidade.",
        skills: ["Prototipagem eletrônica", "Robótica", "Comunicação técnica"], initiatives: ["Oficinas e demonstrações de robótica"],
      },
      en: {
        title: "ROBOTNIK", context: "UTFPR · Robotics and science outreach", role: "Outreach scholarship recipient",
        description: "I developed equipment and helped run electronics and robotics workshops and demonstrations for the local community.",
        skills: ["Electronics prototyping", "Robotics", "Technical communication"], initiatives: ["Robotics workshops and demonstrations"],
      },
    },
  },
  {
    id: "prefeitura-ti", type: "work", period: { start: "2022-02", end: "2022-05" },
    areas: ["hardware"],
    copy: {
      pt: {
        title: "Prefeitura de Pato Branco", chartTitle: "Prefeitura · TI", context: "Infraestrutura e atendimento técnico", role: "Suporte de TI",
        description: "Atendi usuários, fiz manutenção de computadores e configurei sistemas e equipamentos para o trabalho das equipes municipais.",
        skills: ["Diagnóstico de falhas", "Manutenção de computadores", "Suporte ao usuário"],
      },
      en: {
        title: "Pato Branco City Hall", chartTitle: "City Hall · IT", context: "IT infrastructure and support", role: "IT support",
        description: "I supported users, maintained computers and configured systems and equipment for municipal teams.",
        skills: ["Troubleshooting", "Computer maintenance", "User support"],
      },
    },
  },
  {
    id: "pato-a-jato", type: "team", period: { start: "2022", end: "2024" },
    areas: ["hardware", "firmware", "data", "web"],
    copy: {
      pt: {
        title: "Pato a Jato", context: "UTFPR · Shell Eco-marathon", role: "Célula de Eletrônica e, depois, Diretor de Projetos e Finanças",
        description: "Trabalhei na telemetria do veículo de eficiência energética, da aquisição dos sinais à transmissão dos dados. Depois, atuei no planejamento, nas finanças e na representação da equipe em competições.",
        skills: ["Telemetria embarcada", "Sensores", "MQTT", "Gestão de projetos"], initiatives: ["Telemetria do veículo de competição"],
      },
      en: {
        title: "Pato a Jato", context: "UTFPR · Shell Eco-marathon", role: "Electronics team member, then Director of Projects and Finance",
        description: "I worked on the energy-efficient vehicle’s telemetry, from signal acquisition to data transmission. I later handled planning and finances and represented the team at competitions.",
        skills: ["Embedded telemetry", "Sensors", "MQTT", "Project management"], initiatives: ["Competition vehicle telemetry"],
      },
    },
  },
  {
    id: "prefeitura-software", type: "work", period: { start: "2022-05", end: "2024-02" },
    areas: ["data", "web"],
    copy: {
      pt: {
        title: "Secretaria de Ciência, Tecnologia e Inovação", chartTitle: "Secretaria de CT&I", context: "Prefeitura de Pato Branco · Sistemas para serviços públicos", role: "Desenvolvedor de software",
        description: "Desenvolvi o sistema de cadastro e lista de espera dos centros municipais de educação infantil. Também trabalhei no back-end do Qualifica Pato Branco, em painéis para o COMTUR e na estruturação de um projeto de robótica educacional.",
        skills: ["Desenvolvimento web", "Back-end", "Looker Studio", "Robótica educacional"],
        initiatives: ["Lista de espera dos CMEIs", "Qualifica Pato Branco", "Painéis do COMTUR", "Robótica Educacional"],
      },
      en: {
        title: "Department of Science, Technology and Innovation", chartTitle: "City tech department", context: "Pato Branco City Hall · Software for public services", role: "Software developer",
        description: "I built the registration and waitlist system for the city’s early childhood education centers. I also worked on the Qualifica Pato Branco back end, tourism dashboards and an educational robotics program.",
        skills: ["Web development", "Back-end development", "Looker Studio", "Educational robotics"],
        initiatives: ["Early childhood education waitlist", "Qualifica Pato Branco", "Tourism dashboards", "Educational robotics"],
      },
    },
  },
  {
    id: "noctua", type: "work", period: { start: "2025-02", ongoing: true },
    areas: ["hardware", "firmware", "data", "cloud", "web"],
    copy: {
      pt: {
        title: "Noctua", context: "Desenvolvimento de produtos conectados · Pato Branco", role: "Sócio-fundador e engenheiro de computação",
        description: "Desenvolvo produtos que integram placas, firmware, conectividade, serviços na AWS e aplicações web. Também coordeno tecnicamente projetos de pesquisa e desenvolvimento.",
        skills: ["Arquitetura de produto", "Projeto de placas", "IoT", "AWS", "Aplicações web"],
      },
      en: {
        title: "Noctua", context: "Connected product development · Pato Branco, Brazil", role: "Co-founder and computer engineer",
        description: "I build products that bring together circuit boards, firmware, connectivity, AWS services and web applications. I also lead technical work on research and development projects.",
        skills: ["Product architecture", "PCB design", "IoT", "AWS", "Web applications"],
      },
    },
  },
  {
    id: "utfpr", type: "education", period: { end: "2026" },
    areas: ["hardware", "firmware", "data"],
    copy: {
      pt: {
        title: "Engenharia de Computação", chartTitle: "UTFPR · Graduação", context: "Universidade Tecnológica Federal do Paraná · Campus Pato Branco", role: "Bacharelado",
        description: "A formação aproximou eletrônica, programação e processamento de sinais. No trabalho de conclusão, apliquei essas áreas à medição trifásica e à interoperabilidade em redes elétricas.",
        skills: ["Instrumentação", "Processamento de sinais", "Sistemas embarcados"],
      },
      en: {
        title: "Computer Engineering", chartTitle: "UTFPR · Degree", context: "Federal University of Technology – Paraná · Pato Branco campus", role: "Bachelor’s program",
        description: "The degree brought together electronics, programming and signal processing. For my capstone, I applied those disciplines to three-phase metering and interoperability in power grids.",
        skills: ["Instrumentation", "Signal processing", "Embedded systems"],
      },
    },
  },
  {
    id: "pesquisa-combustao", type: "research", period: { start: "2026" },
    areas: ["hardware", "firmware", "data"],
    copy: {
      pt: {
        title: "Instrumentação para pesquisa de combustão", chartTitle: "Combustion DAQ", context: "UTFPR · Iniciação científica em combustão de hidrogênio e etanol", role: "Colaborador em eletrônica e software",
        description: "Contribuí com o esquemático e o layout da placa de aquisição e com o empacotamento Linux do Internal Combustion Monitor.",
        skills: ["KiCad", "Condicionamento de sinais", "Instrumentação", "Distribuição Linux"],
      },
      en: {
        title: "Combustion research instrumentation", chartTitle: "Combustion DAQ", context: "UTFPR · Undergraduate research on hydrogen and ethanol combustion", role: "Electronics and software contributor",
        description: "I contributed to the acquisition board’s schematic and layout and to the Linux packaging of Internal Combustion Monitor.",
        skills: ["KiCad", "Signal conditioning", "Instrumentation", "Linux packaging"],
      },
    },
  },
  {
    id: "tcc-medidor", type: "research", period: { start: "2026" },
    areas: ["hardware", "firmware", "data"],
    copy: {
      pt: {
        title: "Medição para redes elétricas inteligentes", chartTitle: "TCC · Medidor", context: "UTFPR · Trabalho de conclusão de curso", role: "Autor do TCC e desenvolvedor do medidor",
        description: "Integrei a instrumentação elétrica, o processamento embarcado e a publicação padronizada. Três unidades foram instaladas no campus Pato Branco para avaliação em operação.",
        skills: ["Medição trifásica", "Calibração", "STM32", "IEEE 2030.5"],
      },
      en: {
        title: "Metering for smart grids", chartTitle: "Capstone · Meter", context: "UTFPR · Capstone project", role: "Capstone author and meter developer",
        description: "I integrated electrical instrumentation, embedded processing and standards-based publishing. Three units were installed on the Pato Branco campus for field evaluation.",
        skills: ["Three-phase metering", "Calibration", "STM32", "IEEE 2030.5"],
      },
    },
  },
  {
    id: "laboratorio-ota", type: "personal", period: { start: "2026-11" },
    areas: ["firmware", "cloud"],
    copy: {
      pt: {
        title: "Laboratório de atualização remota", chartTitle: "Laboratório OTA", context: "Protótipo independente para ESP32-C6", role: "Desenvolvedor do protótipo",
        description: "Criei um protótipo em Rust para baixar firmware por HTTPS, validar a imagem em um segundo slot e prever a recuperação da versão anterior em caso de falha na inicialização. Extraí a lógica para reutilização e a integrei ao firmware do medidor.",
        skills: ["Rust", "ESP-IDF", "AWS S3", "Atualização remota"], initiatives: ["Biblioteca OTA para ESP-IDF"],
      },
      en: {
        title: "Remote firmware update lab", chartTitle: "OTA lab", context: "Standalone ESP32-C6 prototype", role: "Prototype developer",
        description: "I built a Rust prototype to download firmware over HTTPS, validate the image in a second slot and support recovery to the previous version after a failed boot. I extracted the update logic for reuse and integrated it into the meter firmware.",
        skills: ["Rust", "ESP-IDF", "AWS S3", "Remote firmware updates"], initiatives: ["OTA library for ESP-IDF"],
      },
    },
  },
];
