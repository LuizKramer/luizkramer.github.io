import type { Project } from "./portfolio";

const aquacultureDashboard = {
  src: "/projects/piscicultura/general-visao-geral.png", width: 2560, height: 895,
  alt: { pt: "Painel da General System com mapa do Brasil, status da rede e alarmes", en: "General System dashboard with a map of Brazil, network status and alarms" },
};

const installedMeterPhoto = {
  src: "/projects/medidor/medidor-instalado.jpeg", width: 720, height: 1600,
  alt: { pt: "Medidor instalado no quadro elétrico, dentro de um gabinete para trilho DIN e com o display ligado", en: "Meter installed in an electrical panel in a DIN-rail enclosure with its display on" },
};

const combustionBoardPhoto = {
  src: "/projects/combustion-daq/placa-fabricada.jpeg", width: 1599, height: 899,
  alt: { pt: "Placa de aquisição fabricada com componentes montados e a identificação de roteamento de Luiz Kramer", en: "Fabricated acquisition board with assembled components and Luiz Kramer credited for board routing" },
};

const cmeiRegistrationForm = {
  src: "/projects/reserva-cmei/formulario-reserva.png", width: 2557, height: 891,
  alt: { pt: "Formulário Reserva CMEI no portal da Prefeitura de Pato Branco", en: "CMEI application form on the Pato Branco City Hall portal" },
};

const seedingControllerRender = {
  src: "/projects/real-world-agronomy/placa-de-controle.png", width: 869, height: 780,
  alt: { pt: "Modelo da placa de controle com microcontrolador, conectores e saídas PWM", en: "Control board rendering showing the microcontroller, connectors and PWM outputs" },
};

const roboticsClassPhoto = {
  src: "/projects/robotica-educacional/aula-de-robotica.png", width: 423, height: 517,
  alt: { pt: "Luiz Kramer ministrando uma aula de robótica ao lado de uma projeção", en: "Luiz Kramer teaching a robotics class beside a projected screen" },
};

const ledCubePhoto = {
  src: "/projects/cubo-led/cubo-robotnik-perspectiva.webp", width: 1600, height: 1148,
  alt: { pt: "Cubo de LEDs vermelhos visto em perspectiva, sobre uma base preta com display", en: "Angled view of the red LED cube on a black base with a display" },
};

const benaledInterface = {
  src: "/projects/benaled/interface-desenho.jpeg", width: 1132, height: 782,
  alt: { pt: "Interface de desenho do BenaLed com uma banana e um rosto sorridente na grade de pixels", en: "BenaLed drawing interface with a banana and a smiling face on the pixel grid" },
};

const irrigationControllerPhoto = {
  src: "/projects/sistema-irrigacao/controlador-interno.jpeg", width: 1048, height: 1280,
  alt: { pt: "NodeMCU e módulo de oito relés montados no gabinete azul do controlador de irrigação", en: "NodeMCU and eight-channel relay module mounted inside the blue irrigation controller enclosure" },
};

export const projects: readonly Project[] = [
  {
    id: "piscicultura",
    group: "professional",
    period: "2025–2026",
    slug: { pt: "plataforma-iot-piscicultura", en: "aquaculture-iot-platform" },
    featured: true,
    cover: aquacultureDashboard,
    milestones: ["noctua"],
    areas: ["hardware", "firmware", "data", "cloud", "web"],
    technologies: ["LoRa", "MQTT", "AWS IoT Core", "AWS Lambda", "DynamoDB", "AWS Amplify", "Next.js", "React"],
    links: [
      { href: "https://generalsystem.com.br/index.html", label: { pt: "General System · Solução para aquicultura", en: "General System · Aquaculture solution" } },
    ],
    images: [
      {
        ...aquacultureDashboard,
        caption: { pt: "General System · Visão geral das instalações, com distribuição geográfica, dispositivos ativos e inativos e alarmes.", en: "General System · Overview of installations, with geographic distribution, active and inactive devices, and alarms." },
      },
      {
        src: "/projects/piscicultura/general-detalhe-tanque.png", width: 2560, height: 895,
        alt: { pt: "Tela da General System com gráfico de oxigênio, indicadores do tanque e histórico de ocorrências", en: "General System tank view with an oxygen chart, tank readings and event history" },
        caption: { pt: "General System · Exemplo de acompanhamento por tanque, com histórico de oxigênio, conectividade e registro de ocorrências.", en: "General System · Example of tank-level monitoring, with oxygen history, connectivity and recorded events." },
      },
      {
        src: "/projects/piscicultura/produtor-visao-tanques.png", width: 2560, height: 895,
        alt: { pt: "Interface do produtor com cartões de tanques e o estado dos motores em cada um", en: "Producer interface with pond cards and motor status for each pond" },
        caption: { pt: "Produtor · Visão dos tanques da propriedade, com leituras de oxigênio e temperatura e o estado dos motores.", en: "Producer · Overview of the farm’s ponds, showing oxygen and temperature readings and motor status." },
      },
      {
        src: "/projects/piscicultura/produtor-controle-tanque.png", width: 2560, height: 895,
        alt: { pt: "Tela de um tanque com medidores de oxigênio e temperatura, controle de motores e temporizadores", en: "Individual pond screen showing oxygen and temperature gauges, motor controls and timers" },
        caption: { pt: "Produtor · Tela de um tanque com controles de automação, metas de oxigênio, acionamento dos motores e temporizadores.", en: "Producer · Individual pond view with automation controls, oxygen targets, motor controls and timers." },
      },
    ],
    copy: {
      pt: {
        title: "Plataforma IoT para piscicultura",
        category: "Produto comercial",
        summary: "A General System acompanha as instalações em um painel central, e os produtores monitoram a água e controlam os equipamentos pelo celular.",
        problem: "Quem opera vários tanques precisa acompanhar a qualidade da água e agir diante de mudanças, mesmo quando está longe dos equipamentos.",
        solution: "Desenvolvemos na Noctua uma plataforma que atualiza as leituras de oxigênio dissolvido e temperatura a cada minuto. O produtor acompanha os tanques pelo aplicativo, configura a automação dos aeradores e pode operar os equipamentos manualmente, programar temporizadores e gerenciar o arraçoamento.",
        contribution: "Gerenciei o projeto e coordenei a equipe da Noctua do levantamento de requisitos à entrega. Defini a arquitetura do sistema e concentrei meu trabalho técnico no firmware, incluindo o desenvolvimento das bibliotecas de comunicação LoRa. Fiz correções e propus melhorias no hardware. Também defini a arquitetura inicial na AWS e comecei a implementá-la. Hoje, outras pessoas da equipe mantêm essa infraestrutura.",
        contributionSummary: "Gerenciei o projeto, coordenei a equipe e desenvolvi as bibliotecas LoRa.",
        origin: "No fim de 2024, um professor me procurou sobre uma empresa de Francisco Beltrão que precisava de um sistema com LoRa. Eu já tinha usado essa tecnologia na telemetria da equipe Pato a Jato. No início de 2025, o dono da General System entrou em contato comigo. Preparei o orçamento e fechamos o projeto de piscicultura. Foi nesse contexto que nasceu a Noctua. Depois da primeira entrega, desenvolvemos o painel de monitoramento da General System, que a equipe continua mantendo.",
        resultLabel: "Mais de 180 tanques monitorados",
        result: "A plataforma monitora mais de 180 tanques no Brasil.",
        decisions: [
          { title: "Rádio em campo e MQTT na internet", text: "O gateway concentra as mensagens dos dispositivos via LoRa e usa MQTT para fazer a ponte com a nuvem." },
          { title: "Processamento e histórico na AWS", text: "O AWS IoT Core recebe as mensagens, o Lambda processa os eventos e o DynamoDB mantém os registros usados pela aplicação." },
          { title: "Visão geral para a General System", text: "O painel central reúne o mapa das instalações, a situação dos tanques e dos dispositivos de comunicação e um resumo de alarmes. A equipe pode acompanhar uma propriedade ou consultar as leituras e ocorrências de um tanque." },
          { title: "Automação e controle para o produtor", text: "A automação aciona os aeradores conforme a oxigenação da água. O produtor pode acompanhar as leituras no aplicativo, acionar os equipamentos manualmente, configurar temporizadores e gerenciar o arraçoamento." },
          { title: "Alarmes e histórico de ocorrências", text: "O sistema emite alarmes de oxigênio baixo e queda de energia. O histórico ajuda a investigar essas ocorrências, inclusive quando a causa é externa, como um temporal ou um cabo danificado." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Dispositivos", detail: "Sensores acompanham condições como oxigênio dissolvido e temperatura. Os dispositivos em campo também se conectam a equipamentos como aeradores e alimentadores.", tech: "Sensores · Eletrônica embarcada" },
            { area: "firmware", label: "Gateway", detail: "O gateway agrega as mensagens dos dispositivos e as encaminha para a nuvem. LoRa cobre o enlace em campo e MQTT transporta as mensagens pela internet.", tech: "LoRa · MQTT", connection: "LoRa" },
            { area: "cloud", label: "AWS", detail: "O AWS IoT Core recebe as mensagens, o Lambda processa eventos e o DynamoDB guarda os registros que alimentam o painel.", tech: "IoT Core · Lambda · DynamoDB", connection: "MQTT" },
            { area: "web", label: "Dashboard e app", detail: "A General System acompanha a rede e os alarmes no painel central. O produtor consulta as leituras de cada tanque e controla os equipamentos pela interface web ou pelo app.", tech: "Web: Next.js · React · Amplify", connection: "Dados da plataforma" },
          ], note: "O diagrama segue o caminho das leituras. A plataforma também permite enviar comandos aos equipamentos em campo."
        },
      },
      en: {
        title: "Aquaculture IoT platform",
        category: "Commercial product",
        summary: "General System tracks installations in a central dashboard, and producers monitor water quality and control pond equipment from their phones.",
        problem: "Operators responsible for several ponds need to track water quality and respond to changes, even when they are away from the equipment.",
        solution: "At Noctua, we built a platform that updates dissolved oxygen and temperature readings every minute. Producers can monitor their ponds in the app, set up aerator automation, operate equipment manually, set timers and manage feeding.",
        contribution: "I managed the project and led the Noctua team from requirements gathering through delivery. I designed the system architecture and focused my technical work on firmware, including developing the LoRa communication libraries. I made hardware fixes and proposed improvements. I also designed the initial AWS architecture and began implementing it. Other team members now maintain that infrastructure.",
        contributionSummary: "I managed the project, led the team and developed the LoRa libraries.",
        origin: "In late 2024, a professor told me about a company in Francisco Beltrão that needed a system using LoRa. I had already used the technology for telemetry on the Pato a Jato team. In early 2025, the owner of General System got in touch. I prepared the quote and we agreed to move ahead with the aquaculture project. That project set the stage for the founding of Noctua. After the initial delivery, we developed General System’s monitoring dashboard, which the team still maintains.",
        resultLabel: "More than 180 ponds monitored",
        result: "The platform monitors more than 180 ponds in Brazil.",
        decisions: [
          { title: "Field radio and internet messaging", text: "The gateway collects messages from devices over LoRa and uses MQTT to relay them to the cloud." },
          { title: "Processing and history on AWS", text: "AWS IoT Core receives messages, Lambda processes events and DynamoDB stores the records used by the application." },
          { title: "Operations overview for General System", text: "The central dashboard brings together an installation map, pond and network device status, and an alarm summary. The team can track individual farms or review a pond’s readings and events." },
          { title: "Automation and controls for producers", text: "Automation runs the aerators based on dissolved oxygen levels. Producers can check readings in the app, operate equipment manually, set timers and manage feeding." },
          { title: "Alarms and event history", text: "The system raises alarms for low oxygen and power outages. Event history helps investigate what happened, including external causes such as storms or damaged cables." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Devices", detail: "Sensors track conditions such as dissolved oxygen and temperature. Field devices also connect to equipment such as aerators and feeders.", tech: "Sensors · Embedded electronics" },
            { area: "firmware", label: "Gateway", detail: "The gateway aggregates device messages and relays them to the cloud. LoRa handles the field link and MQTT carries messages over the internet.", tech: "LoRa · MQTT", connection: "LoRa" },
            { area: "cloud", label: "AWS", detail: "AWS IoT Core receives messages, Lambda processes events and DynamoDB stores the records that feed the dashboard.", tech: "IoT Core · Lambda · DynamoDB", connection: "MQTT" },
            { area: "web", label: "Dashboard and app", detail: "General System tracks the network and alarms in the central dashboard. Producers review readings for each pond and control equipment through the web interface or app.", tech: "Web: Next.js · React · Amplify", connection: "Platform data" },
          ], note: "The diagram follows the readings. The platform can also send commands to field equipment."
        },
      },
    },
  },
  {
    id: "real-world-agronomy",
    group: "professional",
    period: "2025–2026",
    slug: { pt: "controle-plantio-direto", en: "no-till-seeding-controller" },
    cover: seedingControllerRender,
    milestones: ["noctua"],
    areas: ["hardware", "firmware"],
    technologies: ["KiCad", "STM32F103", "PWM", "Nextion 4.3″"],
    images: [
      {
        ...seedingControllerRender,
        caption: { pt: "Modelo da placa de controle projetada no KiCad.", en: "Rendering of the control board designed in KiCad." },
      },
      {
        src: "/projects/real-world-agronomy/placa-e-ihm.jpeg", width: 899, height: 1599,
        alt: { pt: "Placa de controle ligada em bancada a uma tela Nextion com opções de cultivo", en: "Control board connected on the bench to a Nextion touchscreen showing crop options" },
        caption: { pt: "Placa de controle e tela Nextion em teste de bancada.", en: "Control board and Nextion touchscreen during bench testing." },
      },
      {
        src: "/projects/real-world-agronomy/placa-de-acionamento.jpeg", width: 899, height: 1599,
        alt: { pt: "Placa de acionamento dos motores com fusíveis e bornes de ligação", en: "Motor driver board with fuses and terminal blocks" },
        caption: { pt: "Placa de acionamento dos motores, com fusíveis e conectores para o chicote.", en: "Motor driver board with fuses and connectors for the wiring harness." },
      },
    ],
    copy: {
      pt: {
        title: "Controle eletrônico para plantio direto",
        category: "Automação agrícola · Real World Agronomy",
        summary: "Eletrônica para um implemento de plantio direto acoplado à colheitadeira. O produtor ajusta a quantidade e a velocidade de distribuição das sementes pela tela.",
        problem: "A Real World Agronomy precisava controlar os motores de dosagem e dispersão de sementes em um implemento de plantio direto acoplado à colheitadeira.",
        solution: "O sistema combina uma placa de controle, uma placa de acionamento dos motores e uma interface de operação Nextion de 4,3 polegadas. Pela tela, o produtor configura a quantidade de sementes e a velocidade de distribuição.",
        contribution: "Gerenciei o projeto e coordenei a equipe da Noctua do levantamento de requisitos à entrega. Projetei as placas eletrônicas de controle e acionamento dos motores. A equipe montou o chicote elétrico completo e validou o sistema em campo.",
        resultLabel: "Sistema validado em campo e entregue",
        result: "Após a validação em campo, o sistema foi entregue à Real World Agronomy e está com a empresa.",
        decisions: [
          { title: "Dosagem e dispersão", text: "O controle foi dividido em duas funções. Uma regula a quantidade de sementes liberada, e a outra regula a velocidade com que as sementes são dispersas." },
          { title: "Controle e acionamento em placas dedicadas", text: "A placa com STM32 recebe os ajustes da tela e envia sinais PWM para a placa de acionamento, que comanda os motores." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Tela do produtor", detail: "O produtor ajusta a quantidade de sementes e a velocidade de distribuição na tela sensível ao toque.", tech: "IHM Nextion de 4,3 polegadas" },
            { area: "firmware", label: "Placa de controle", detail: "O microcontrolador usa os ajustes recebidos para gerar os sinais que comandam os motores.", tech: "STM32F103 · PWM", connection: "Parâmetros de operação" },
            { area: "hardware", label: "Dosagem e dispersão", detail: "A placa de acionamento comanda os motores responsáveis por dosar e dispersar as sementes.", tech: "Placa de acionamento · Motores", connection: "Sinais PWM" },
          ]
        },
      },
      en: {
        title: "Electronic control for no-till seeding",
        category: "Agricultural automation · Real World Agronomy",
        summary: "Control electronics for a combine-mounted no-till seeding implement. Operators set how much seed to apply and how fast to spread it from a touchscreen.",
        problem: "Real World Agronomy needed a way to control the seed metering and spreading motors on a combine-mounted no-till seeding implement.",
        solution: "The system combines a control board, a motor driver board and a 4.3-inch Nextion touchscreen. Operators use the screen to set the seed quantity and spreading speed.",
        contribution: "I managed the project and led the Noctua team from requirements gathering through delivery. I designed the control and motor driver boards. The team assembled the complete wiring harness and validated the system in the field.",
        resultLabel: "Field-tested system delivered to the client",
        result: "After field validation, the system was delivered to Real World Agronomy and remains with the company.",
        decisions: [
          { title: "Seed metering and spreading", text: "The controller handles two functions. One regulates how much seed is released, and the other regulates how fast it is spread." },
          { title: "Dedicated control and motor driver boards", text: "The STM32 control board receives the touchscreen settings and sends PWM signals to the driver board, which operates the motors." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Operator touchscreen", detail: "The operator sets the seed quantity and spreading speed on the touchscreen.", tech: "4.3-inch Nextion HMI" },
            { area: "firmware", label: "Control board", detail: "The microcontroller uses the operator’s settings to generate the motor control signals.", tech: "STM32F103 · PWM", connection: "Operator settings" },
            { area: "hardware", label: "Metering and spreading", detail: "The driver board operates the motors that meter and spread the seeds.", tech: "Motor driver board · Motors", connection: "PWM signals" },
          ]
        },
      },
    },
  },
  {
    id: "reserva-cmei",
    group: "professional",
    period: "2023",
    slug: { pt: "reserva-cmei-pato-branco", en: "pato-branco-childcare-waitlist" },
    cover: cmeiRegistrationForm,
    milestones: ["prefeitura-software"],
    areas: ["web", "data", "cloud"],
    technologies: ["Next.js", "MongoDB", "Google Cloud Platform (GCP)"],
    links: [
      { href: "https://edu.patobranco.pr.gov.br/", label: { pt: "Portal da Secretaria de Educação e Cultura", en: "Department of Education and Culture portal" } },
      { href: "https://edu.patobranco.pr.gov.br/reserva/cmei", label: { pt: "Formulário Reserva CMEI", en: "CMEI application form" } },
    ],
    images: [
      {
        ...cmeiRegistrationForm,
        caption: { pt: "Formulário público para solicitar vaga nos Centros Municipais de Educação Infantil de Pato Branco.", en: "Public application form for a place at one of Pato Branco’s municipal early childhood education centers." },
      },
    ],
    copy: {
      pt: {
        title: "Reserva CMEI de Pato Branco",
        category: "Serviço público · Educação",
        summary: "Sistema de cadastro para solicitar vagas nos CMEIs, com relatórios para a gestão da lista de espera municipal.",
        problem: "A Prefeitura precisava centralizar as solicitações de vaga nos Centros Municipais de Educação Infantil (CMEIs) e acompanhar a demanda na cidade.",
        solution: "O portal reúne o formulário de inscrição das famílias e a página inicial da Secretaria Municipal de Educação e Cultura. O sistema usa os dados das inscrições para gerar relatórios para a equipe da Secretaria.",
        contribution: "Como desenvolvedor na Prefeitura de Pato Branco, defini a arquitetura do sistema com Next.js e MongoDB, desenvolvi o cadastro e criei a página inicial da Secretaria Municipal de Educação e Cultura.",
        resultLabel: "Relatórios para gerir a lista de espera dos CMEIs",
        result: "A Secretaria usa os relatórios gerados a partir dos cadastros para acompanhar a lista de espera no município e planejar a oferta de vagas.",
        decisions: [
          { title: "Cadastro centralizado", text: "O formulário organiza as informações da solicitação e as opções de CMEI indicadas pelas famílias. A aplicação usa Next.js e armazena os cadastros em MongoDB. A hospedagem foi feita no Google Cloud Platform (GCP)." },
          { title: "Acesso aos serviços da Secretaria", text: "A página inicial reúne os serviços de educação infantil e encaminha as famílias ao formulário de inscrição." },
        ],
        diagram: {
          steps: [
            { area: "web", label: "Solicitação", detail: "A família preenche o formulário on-line e indica os CMEIs de preferência.", tech: "Next.js" },
            { area: "data", label: "Cadastro", detail: "As solicitações ficam reunidas em uma base de dados municipal.", tech: "MongoDB", connection: "Formulário enviado" },
            { area: "data", label: "Relatórios", detail: "A Secretaria consulta relatórios gerados a partir dos cadastros para gerir a lista de espera.", tech: "Gestão municipal", connection: "Dados dos cadastros" },
          ]
        },
      },
      en: {
        title: "Pato Branco CMEI application system",
        category: "Public services · Education",
        summary: "A web application for requesting places at municipal early childhood education centers, with reports for managing the citywide waitlist.",
        problem: "Pato Branco City Hall needed to bring applications for places at its municipal early childhood education centers (CMEIs) together and track demand across the city.",
        solution: "The portal includes the family application form and the Department of Education and Culture homepage. The system uses application data to generate reports for department staff.",
        contribution: "As a software developer at Pato Branco City Hall, I defined the system architecture using Next.js and MongoDB, built the application form and created the Department of Education and Culture homepage.",
        resultLabel: "Reports for managing the preschool waitlist",
        result: "The department uses reports generated from applications to track the citywide waitlist and plan the availability of places.",
        decisions: [
          { title: "Centralized applications", text: "The form organizes application details and families’ preferred centers. The application uses Next.js and stores applications in MongoDB. It was hosted on Google Cloud Platform (GCP)." },
          { title: "Access to department services", text: "The department homepage brings together early childhood education services and directs families to the application form." },
        ],
        diagram: {
          steps: [
            { area: "web", label: "Application", detail: "Families fill in the online form and select their preferred centers.", tech: "Next.js" },
            { area: "data", label: "Records", detail: "Applications are collected in a municipal database.", tech: "MongoDB", connection: "Submitted form" },
            { area: "data", label: "Reports", detail: "Department staff use reports generated from application records to manage the waitlist.", tech: "Municipal services", connection: "Application records" },
          ]
        },
      },
    },
  },
  {
    id: "qualifica-pato-branco",
    group: "professional",
    period: "2023",
    slug: { pt: "qualifica-pato-branco", en: "qualifica-pato-branco" },
    milestones: ["prefeitura-software"],
    areas: ["web", "data", "cloud"],
    technologies: ["PHP", "MySQL", "Google Cloud Platform (GCP)"],
    links: [
      { href: "https://qualificapb.com.br/", label: { pt: "Plataforma Qualifica Pato Branco", en: "Qualifica Pato Branco platform" } },
      { href: "https://patobranco.pr.gov.br/secretaria-municipal-de-desenvolvimento-economico/", label: { pt: "Programa Qualifica PB na Prefeitura", en: "Qualifica PB program at Pato Branco City Hall" } },
    ],
    copy: {
      pt: {
        title: "Qualifica Pato Branco",
        category: "Serviço público · Capacitação",
        summary: "Plataforma municipal que divulga cursos de capacitação profissional para a população de Pato Branco.",
        problem: "O programa municipal precisava reunir as oportunidades de capacitação em um canal público de consulta.",
        solution: "A plataforma apresenta cursos de diferentes áreas, com informações sobre a instituição responsável, a data de início e o conteúdo de cada oferta.",
        contribution: "Em 2023, durante meu trabalho como desenvolvedor na Prefeitura de Pato Branco, participei do desenvolvimento do back-end da plataforma.",
        resultLabel: "Catálogo público de cursos de capacitação",
        result: "A população de Pato Branco pode consultar em um só lugar as ofertas de capacitação do programa Qualifica PB.",
        decisions: [
          { title: "Back-end e hospedagem", text: "O back-end foi desenvolvido em PHP, com MySQL para armazenamento de dados. A aplicação foi hospedada no Google Cloud Platform (GCP)." },
        ],
      },
      en: {
        title: "Qualifica Pato Branco",
        category: "Public services · Training",
        summary: "A municipal platform that lists vocational training courses for residents of Pato Branco.",
        problem: "The municipal program needed a public place to list its training opportunities.",
        solution: "The platform presents courses across several subject areas, with the provider, start date and description for each offering.",
        contribution: "In 2023, while working as a software developer at Pato Branco City Hall, I contributed to the platform’s back-end development.",
        resultLabel: "Public catalog of vocational training courses",
        result: "Pato Branco residents can find the Qualifica PB program’s training opportunities in one place.",
        decisions: [
          { title: "Back end and hosting", text: "The back end was built with PHP and used MySQL for data storage. The application was hosted on Google Cloud Platform (GCP)." },
        ],
      },
    },
  },
  {
    id: "robotica-educacional",
    group: "professional",
    period: "2022–2023",
    slug: { pt: "formacao-professores-robotica", en: "robotics-teacher-training" },
    cover: { ...roboticsClassPhoto, objectPosition: "50% 53%" },
    milestones: ["prefeitura-software"],
    areas: ["hardware", "firmware"],
    technologies: [],
    links: [
      { href: "https://patob.com.br/2023/08/10/projeto-de-robotica-22-professores-de-dez-municipios-da-regiao-sao-certificados/", label: { pt: "PatoB · Reportagem sobre a certificação dos professores", en: "PatoB · Coverage of the teacher certification ceremony (in Portuguese)" } },
      { href: "https://patobranco.pr.gov.br/wp-content/uploads/2024/07/PE-272024-Robotica-Remanescentes.pdf", label: { pt: "Prefeitura de Pato Branco · Histórico e certificação da primeira turma (PDF)", en: "Pato Branco City Hall · Program history and first cohort certification (PDF in Portuguese)" } },
    ],
    images: [
      {
        ...roboticsClassPhoto,
        caption: { pt: "Uma das aulas de robótica que ministrei.", en: "One of the robotics classes I taught." },
      },
      {
        src: "/projects/robotica-educacional/robo-chassi-modular.jpeg", width: 900, height: 1600,
        alt: { pt: "Robô seguidor de linha com chassi modular e luzes vermelhas", en: "Line-following robot with a modular chassis and red lights" },
        caption: { pt: "Robô seguidor de linha com chassi modular, montado por um participante.", en: "Modular line-following robot built by a participant." },
      },
      {
        src: "/projects/robotica-educacional/robo-personalizado-verde.jpeg", width: 899, height: 1599,
        alt: { pt: "Robô sobre duas rodas com carroceria de papelão pintada de verde, azul e amarelo", en: "Wheeled robot with a green, blue and yellow painted cardboard body" },
        caption: { pt: "Montagem de um participante com carroceria personalizada em papelão.", en: "A participant’s robot with a custom cardboard body." },
      },
      {
        src: "/projects/robotica-educacional/robo-personalizado-vermelho.jpeg", width: 899, height: 1599,
        alt: { pt: "Robô com carroceria vermelha pintada à mão e sensor visível na parte frontal", en: "Robot with a hand-painted red body and a visible front sensor" },
        caption: { pt: "Outro robô montado na formação, com o sensor visível na parte frontal.", en: "Another robot built during the course, with its front sensor visible." },
      },

    ],
    copy: {
      pt: {
        title: "Formação de professores em robótica",
        category: "Educação pública · Robótica educacional",
        summary: "Formação prática para professores da regional de educação de Pato Branco, com montagem e programação de robôs seguidores de linha.",
        problem: "O projeto regional buscava preparar professores da rede municipal para levar a robótica às escolas, com foco em alunos do 4º e do 5º ano do ensino fundamental.",
        solution: "A formação usou a abordagem STEAM para ensinar eletrônica, programação, prototipagem e pensamento computacional com atividades práticas de robótica.",
        contribution: "Entre 2022 e 2023, integrei a equipe de instrutores. Montei os kits de robótica, preparei e ministrei aulas e elaborei um plano de aula para que os professores pudessem aplicar as atividades em seus municípios.",
        resultLabel: "22 professores de dez municípios certificados",
        result: "Na atividade final, cada professor desenvolveu seu próprio robô seguidor de linha. Em 10 de agosto de 2023, 22 professores de dez municípios do Sudoeste do Paraná receberam a certificação da primeira etapa.",
        decisions: [
          { title: "Um projeto prático para integrar os conceitos", text: "O robô seguidor de linha reúne montagem, eletrônica e programação em um exercício. Os professores puderam testar como o robô respondia às leituras dos sensores ao percorrer uma pista." },
          { title: "Materiais para aplicar as atividades nas escolas", text: "O plano de aula orientava a realização das atividades nas turmas. Cada professor recebeu um notebook e cada município recebeu dez kits de robótica para trabalhar com os alunos." },
        ],
      },
      en: {
        title: "Robotics training for teachers",
        category: "Public education · Educational robotics",
        summary: "Hands-on training for teachers in the Pato Branco education region, centered on building and programming line-following robots.",
        problem: "The regional program trained municipal school teachers to bring robotics into their classrooms, with a focus on fourth- and fifth-grade students.",
        solution: "The course used a STEAM approach to teach electronics, programming, prototyping and computational thinking through hands-on robotics activities.",
        contribution: "From 2022 to 2023, I was part of the instructor team. I assembled the robotics kits, prepared and taught classes, and wrote a lesson plan that teachers could use in their own municipalities.",
        resultLabel: "22 teachers from ten municipalities certified",
        result: "For the final project, each teacher built their own line-following robot. On August 10, 2023, 22 teachers from ten municipalities in southwestern Paraná received certificates for completing the first phase.",
        decisions: [
          { title: "A hands-on project to bring the concepts together", text: "The line-following robot combines assembly, electronics and programming in one exercise. Teachers could see how the robot responded to sensor readings as it moved along a track." },
          { title: "Materials for running the activities in schools", text: "The lesson plan helped teachers run the activities in their own classes. Each teacher received a laptop, and each municipality received ten robotics kits for classroom use." },
        ],
      },
    },
  },
  {
    id: "medidor",
    group: "university",
    period: "2026",
    slug: { pt: "medidor-inteligente-ieee-2030-5", en: "ieee-2030-5-smart-meter" },
    featured: true,
    cover: { ...installedMeterPhoto, objectPosition: "50% 42%" },
    milestones: ["tcc-medidor", "utfpr", "laboratorio-ota"],
    areas: ["hardware", "firmware", "data"],
    technologies: ["KiCad", "STM32F411CE", "ESP32-C6", "Rust", "ESP-IDF", "UART", "Wi-Fi", "HTTPS", "IEEE 2030.5", "Python", "Streamlit"],
    links: [
      { href: "https://energia.pb.utfpr.edu.br:21443/", label: { pt: "Energia PB · Plataforma de monitoramento da UTFPR", en: "Energia PB · UTFPR monitoring platform" } },
      { href: "https://repositorio.utfpr.edu.br/jspui/handle/1/30529", label: { pt: "UTFPR · Trabalho que originou o servidor", en: "UTFPR · Thesis behind the server" } },
      { href: "https://standards.ieee.org/ieee/2030.5/11216/", label: { pt: "IEEE · Padrão 2030.5", en: "IEEE · 2030.5 standard" } },
    ],
    images: [
      {
        src: "/projects/medidor/placa-principal-verso.jpeg", width: 899, height: 1599,
        alt: { pt: "Verso da placa principal do medidor trifásico, com componentes soldados e o logotipo da UTFPR", en: "Back of the three-phase meter’s main board, with soldered components and the UTFPR logo" },
        caption: { pt: "Verso da placa principal da segunda versão do medidor.", en: "Back of the main board in the second meter revision." },
      },
      {
        src: "/projects/medidor/conjunto-placas.jpeg", width: 899, height: 1599,
        alt: { pt: "Placa principal e shield frontal encaixadas, com o módulo de alimentação e os conectores à vista", en: "Main board and front shield fitted together, with the power module and connectors visible" },
        caption: { pt: "Conjunto montado com a placa principal e a shield frontal.", en: "Assembled main board and front shield." },
      },
      {
        src: "/projects/medidor/shield-frontal.jpeg", width: 899, height: 1599,
        alt: { pt: "Shield frontal com bornes de ligação, display OLED e botão de configuração", en: "Front shield with terminal blocks, OLED display and configuration button" },
        caption: { pt: "Shield frontal com conexões de medição, display e botão de configuração.", en: "Front shield with measurement terminals, display and configuration button." },
      },
      {
        ...installedMeterPhoto,
        caption: { pt: "Medidor em operação no quadro elétrico, com as leituras disponíveis no display.", en: "Meter operating in the electrical panel, with readings on the display." },
      },
      {
        src: "/projects/medidor/energia-pb-visao-geral.png", width: 2560, height: 895,
        alt: { pt: "Interface SolarDash com gráfico de potência da geração fotovoltaica do campus e seleção de equipamentos", en: "SolarDash screen with a campus photovoltaic power chart and equipment selection" },
        caption: { pt: "Energia PB · Visão geral do SolarDash com a curva de geração fotovoltaica do campus e filtros por equipamento e período.", en: "Energia PB · SolarDash overview showing campus photovoltaic generation and filters for equipment and date range." },
      },
    ],
    copy: {
      pt: {
        title: "Medidor inteligente IEEE 2030.5",
        category: "TCC · Redes elétricas",
        summary: "Medidor trifásico que calcula grandezas elétricas no próprio equipamento e publica as leituras diretamente em um servidor IEEE 2030.5.",
        problem: "O monitoramento elétrico do campus precisava reunir informações de diferentes pontos em um formato comum para consulta remota.",
        solution: "Construí um medidor de duas placas para gabinete de trilho DIN. A placa principal reúne alimentação, instrumentação de tensão e os microcontroladores. A shield frontal concentra a instrumentação de corrente, os conectores, o display e o botão de configuração.",
        contribution: "Desenvolvi todo o hardware do medidor, incluindo os esquemáticos e o roteamento da placa principal e da shield, além dos circuitos de aquisição de tensão e corrente. Trabalhei tanto no firmware de aquisição e processamento do STM32 quanto no de comunicação do ESP32-C6. Também refatorei a interface web da plataforma Energia PB (SolarDash).",
        contributionSummary: "Projetei as duas placas e trabalhei nos firmwares de aquisição e comunicação e na interface Energia PB.",
        resultLabel: "3 unidades instaladas no campus Pato Branco",
        result: "Três unidades instaladas no campus Pato Branco monitoraram os circuitos dos blocos I, J e N junto ao transformador 1. Cada unidade disponibilizou 26 leituras no servidor, com intervalo nominal de 15 segundos.",
        decisions: [
          { title: "Aquisição e rede em dois microcontroladores", text: "O STM32F411CE adquire e processa os sinais. O ESP32-C6 recebe os dados pela interface serial e cuida da rede, do display e da configuração local." },
          { title: "Publicação direta via IEEE 2030.5", text: "Integrei a biblioteca cliente do grupo de pesquisa ao firmware do ESP32-C6 e ao servidor desenvolvido por Adriano Dall Pizzol Diaz. Cada leitura inclui unidade, grandeza, fase quando aplicável e registro de tempo. O envio usa HTTPS com certificado de cliente." },
          { title: "Consulta e análise no Energia PB", text: "Refatorei a interface SolarDash, em Python e Streamlit, incluindo a visão geral, a análise de séries por equipamento e a exportação em CSV." },
          { title: "Verificação em campo", text: "Após o ajuste em bancada, as tensões das três unidades foram comparadas com as de um medidor comercial ligado ao mesmo barramento. As diferenças percentuais médias por fase ficaram entre −1,66% e −1,16% no recorte analisado." },
          { title: "Atualização remota do firmware", text: "Uma evolução posterior do firmware acrescentou download por HTTPS e instalação em dois slots, com retorno à versão anterior previsto para falhas de inicialização. Os resultados de campo acima se referem à medição e à publicação do TCC." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Instrumentação", detail: "A placa principal condiciona os sinais de tensão. A shield frontal mede a corrente e encaminha os sinais analógicos ao STM32. A instalação em campo usa transformadores de corrente.", tech: "KiCad · Instrumentação trifásica" },
            { area: "firmware", label: "STM32", detail: "O STM32 amostra os sinais e calcula grandezas como tensão, corrente, potência e energia. O processamento acontece no próprio equipamento.", tech: "STM32F411CE · Processamento de sinais", connection: "Sinais analógicos" },
            { area: "firmware", label: "ESP32-C6", detail: "O ESP32 recebe as medições pela serial, atualiza o display e prepara os recursos de medição para envio pela rede.", tech: "Rust · UART · Wi-Fi", connection: "Interface serial" },
            { area: "data", label: "Servidor", detail: "O cliente publica as leituras no servidor IEEE 2030.5, que as disponibiliza para consulta na plataforma Energia PB.", tech: "IEEE 2030.5 · HTTPS", connection: "Wi-Fi / HTTPS" },
          ]
        },
      },
      en: {
        title: "IEEE 2030.5 smart meter",
        category: "Capstone · Power grids",
        summary: "A three-phase meter calculates electrical quantities on the device and publishes the readings directly to an IEEE 2030.5 server.",
        problem: "Campus electrical monitoring needed a common format for collecting and remotely viewing data from several locations.",
        solution: "I built a two-board meter for a DIN-rail enclosure. The main board houses the power supply, voltage instrumentation and microcontrollers. The front shield houses the current instrumentation, connectors, display and configuration button.",
        contribution: "I designed all the meter hardware, including the main board and front shield schematics and layouts, and the voltage and current acquisition circuits. I worked on the STM32 acquisition and processing firmware and the ESP32-C6 communications firmware. I also refactored the Energia PB web interface (SolarDash).",
        contributionSummary: "I designed both boards and worked on the acquisition and communications firmware and the Energia PB interface.",
        resultLabel: "3 units installed on the Pato Branco campus",
        result: "Three units installed on the Pato Branco campus monitored the circuits for buildings I, J and N at Transformer 1. Each made 26 readings available on the server at a nominal 15-second interval.",
        decisions: [
          { title: "Separate acquisition and networking", text: "The STM32F411CE acquires and processes signals. The ESP32-C6 receives the data over serial and handles networking, the display and local configuration." },
          { title: "Direct publishing via IEEE 2030.5", text: "I incorporated the research group’s client library into the ESP32-C6 firmware and integrated it with the server developed by Adriano Dall Pizzol Diaz. Each reading includes a unit, quantity, phase where applicable and timestamp. Publishing uses HTTPS with a client certificate." },
          { title: "Reviewing and analyzing data in Energia PB", text: "I refactored SolarDash, the Python and Streamlit interface, including the overview, time-series analysis by equipment and CSV export." },
          { title: "Field verification", text: "After bench adjustment, voltages from the three units were compared with a commercial meter connected to the same busbar. Average percentage differences per phase ranged from −1.66% to −1.16% in the period analyzed." },
          { title: "Remote firmware updates", text: "A later firmware revision added HTTPS downloads and a two-slot installation flow designed to recover the previous version after boot failure. The field results above cover the capstone’s metering and publishing." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Instrumentation", detail: "The main board conditions the voltage signals. The front shield measures current and sends analog signals to the STM32. The field installation uses current transformers.", tech: "KiCad · Three-phase instrumentation" },
            { area: "firmware", label: "STM32", detail: "The STM32 samples signals and calculates quantities such as voltage, current, power and energy. Processing takes place on the meter.", tech: "STM32F411CE · Signal processing", connection: "Analog signals" },
            { area: "firmware", label: "ESP32-C6", detail: "The ESP32 receives the measurements over serial, updates the display and prepares measurement resources for publishing over the network.", tech: "Rust · UART · Wi-Fi", connection: "Serial interface" },
            { area: "data", label: "Server", detail: "The client publishes readings to the IEEE 2030.5 server, where the Energia PB platform makes them available for viewing.", tech: "IEEE 2030.5 · HTTPS", connection: "Wi-Fi / HTTPS" },
          ]
        },
      },
    },
  },
  {
    id: "combustion-daq",
    group: "university",
    period: "2026",
    slug: { pt: "combustion-daq", en: "combustion-daq" },
    cover: { ...combustionBoardPhoto, objectPosition: "50% 55%" },
    milestones: ["pesquisa-combustao", "utfpr"],
    areas: ["hardware", "firmware", "data"],
    technologies: ["KiCad", "STM32F411", "C", "USB CDC", "Python", "Dear PyGui", "SQLite", "AppImage"],
    links: [
      { href: "https://www.st.com/en/microcontrollers-microprocessors/stm32f411ce.html", label: { pt: "STMicroelectronics · Microcontrolador STM32F411CE", en: "STMicroelectronics · STM32F411CE microcontroller" } },
    ],
    images: [
      {
        src: "/projects/combustion-daq/bancada-experimental.jpeg", width: 539, height: 297,
        alt: { pt: "Bancada experimental com a sonda de pressão e a captura do sinal identificadas", en: "Experimental bench with the pressure probe and signal acquisition circuit marked" },
        caption: { pt: "Bancada experimental instrumentada para a coleta de sinais de pressão.", en: "Experimental bench instrumented to collect pressure signals." },
      },
      {
        src: "/projects/combustion-daq/prototipo-de-aquisicao.jpeg", width: 464, height: 464,
        alt: { pt: "Protótipo de aquisição em fenolite ao lado de um osciloscópio e um sensor de rotação", en: "Phenolic-board acquisition prototype beside an oscilloscope and a rotation sensor" },
        caption: { pt: "Protótipo em fenolite usado na validação em bancada, com o circuito de aquisição e o sensor de rotação.", en: "Phenolic-board prototype used for bench validation, with the acquisition circuit and rotation sensor." },
      },
      {
        src: "/projects/combustion-daq/monitor-na-bancada.jpeg", width: 613, height: 347,
        alt: { pt: "Notebook exibindo o Internal Combustion Monitor conectado ao protótipo de aquisição na bancada", en: "Laptop running Internal Combustion Monitor connected to the acquisition prototype on the bench" },
        caption: { pt: "Demonstração da integração entre o protótipo, o firmware e o Internal Combustion Monitor apresentada no SICITE 2026.", en: "Bench demonstration of the prototype, firmware and Internal Combustion Monitor shown at SICITE 2026." },
      },
      {
        src: "/projects/combustion-daq/pressao-no-tempo.jpeg", width: 576, height: 351,
        alt: { pt: "Gráfico do monitor com picos de pressão ao longo do tempo", en: "Monitor chart showing pressure peaks over time" },
        caption: { pt: "Série experimental de pressão ao longo do tempo, apresentada no SICITE 2026.", en: "Experimental pressure time series presented at SICITE 2026." },
      },
      {
        src: "/projects/combustion-daq/pressao-por-angulo.jpeg", width: 562, height: 351,
        alt: { pt: "Gráfico do ICM com pressão simulada em função do ângulo do virabrequim", en: "ICM chart plotting simulated pressure against crankshaft angle" },
        caption: { pt: "Simulação no ICM da pressão em função do ângulo do virabrequim.", en: "ICM simulation of pressure as a function of crankshaft angle." },
      },
      {
        src: "/projects/combustion-daq/placa-energizada.jpeg", width: 899, height: 1599,
        alt: { pt: "Placa de aquisição energizada com LEDs acesos", en: "Powered acquisition board with illuminated LEDs" },
        caption: { pt: "Placa fabricada e energizada, com os indicadores acesos.", en: "Fabricated board powered on, with its indicators lit." },
      },
      {
        src: "/projects/combustion-daq/placa-vista-superior.jpeg", width: 899, height: 1599,
        alt: { pt: "Vista superior da placa de aquisição montada, com bornes, fusível e microcontrolador", en: "Top view of the assembled acquisition board with terminal blocks, a fuse and the microcontroller" },
        caption: { pt: "Vista superior da placa de aquisição montada.", en: "Top view of the assembled acquisition board." },
      },
      {
        ...combustionBoardPhoto,
        caption: { pt: "Placa de circuito impresso dedicada, fabricada para a etapa seguinte de validação.", en: "Dedicated printed circuit board fabricated for the next stage of validation." },
      },
    ],
    copy: {
      pt: {
        title: "Combustion DAQ",
        category: "Pesquisa · Instrumentação",
        summary: "Sistema de aquisição desenvolvido na UTFPR para relacionar a pressão no cilindro à posição do motor durante ensaios de combustão.",
        problem: "Para comparar ensaios, a equipe precisava saber como a pressão no cilindro variava conforme o virabrequim girava. Isso exigia adquirir os dois sinais e registrá-los na mesma coleta.",
        solution: "Desenvolvemos um sistema com hardware de condicionamento de sinais, firmware de aquisição no STM32 e o Internal Combustion Monitor (ICM), aplicativo para visualizar e registrar as leituras.",
        contribution: "Fui responsável pelo projeto e pela implementação do hardware de aquisição. Desenvolvi o circuito de condicionamento, fiz o esquemático e o roteamento no KiCad e preparei os arquivos de fabricação. Também contribuí com o empacotamento do ICM para Linux. Matheus Deodato Cadamuro trabalhou no firmware e Samuel Minuzzo Pereira na interface do monitor.",
        origin: "O trabalho foi desenvolvido na UTFPR, Campus Pato Branco, sob orientação de Josimar Souza Rosa. No SICITE 2026, apresentamos a implementação do hardware e os resultados da integração com o firmware e o monitor.",
        resultLabel: "Protótipo validado em bancada",
        result: "A apresentação no SICITE 2026 documenta a aquisição de pressão e posição angular com o protótipo em fenolite integrado ao ICM. A placa de circuito impresso dedicada foi fabricada para a etapa seguinte de validação.",
        decisions: [
          { title: "Pressão associada à posição do motor", text: "O circuito condiciona o sinal analógico da sonda de pressão e recebe a posição do virabrequim de um encoder. O firmware reúne os dois sinais para análise no monitor." },
          { title: "Uma interface para análise e registro", text: "O ICM reúne curvas de pressão no tempo e por ângulo, análise por ciclo e o armazenamento de sessões, amostras e indicadores em SQLite." },
          { title: "Execução sem bancada", text: "O simulador usa a mesma interface de aquisição do aplicativo. O empacotamento em AppImage reúne o aplicativo e suas dependências para Linux." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Placa de aquisição", detail: "O esquemático reúne alimentação, interface do encoder e filtragem e adequação de nível do sinal analógico antes do STM32.", tech: "KiCad · Encoder · Condicionamento" },
            { area: "firmware", label: "Firmware STM32", detail: "No protótipo versionado, o STM32 lê a posição pelo encoder, converte a pressão pelo ADC e envia amostras binárias em blocos por USB.", tech: "STM32F411 · ADC · USB CDC", connection: "Sinal analógico e pulsos" },
            { area: "data", label: "Internal Combustion Monitor", detail: "O ICM documenta um leitor USB serial para IC-HDP/1 em JSON por linha. Também aceita dados simulados, exibe curvas por ciclo e registra sessões em SQLite.", tech: "Python · Dear PyGui · SQLite", connection: "USB · formatos a conciliar" },
          ], note: "A demonstração em bancada integrou o protótipo em fenolite ao monitor. Os repositórios consultados documentam formatos USB distintos para o firmware e o ICM, respectivamente quadros binários e JSON por linha. A compatibilidade entre essas revisões específicas ainda precisa ser confirmada."
        },
      },
      en: {
        title: "Combustion DAQ",
        category: "Research · Instrumentation",
        summary: "Acquisition system developed at UTFPR to relate cylinder pressure to engine position during combustion tests.",
        problem: "To compare tests, the team needed to understand how cylinder pressure changed as the crankshaft turned. That required acquiring and recording both signals during the same run.",
        solution: "We built a system with signal conditioning hardware, STM32 acquisition firmware and Internal Combustion Monitor (ICM), an application that displays and records the readings.",
        contribution: "I was responsible for designing and implementing the acquisition hardware. I developed the conditioning circuit, created the KiCad schematic and board layout, and prepared the manufacturing files. I also contributed to packaging ICM for Linux. Matheus Deodato Cadamuro worked on the firmware and Samuel Minuzzo Pereira worked on the monitor interface.",
        origin: "The work was carried out at UTFPR’s Pato Branco campus under the supervision of Josimar Souza Rosa. At SICITE 2026, we presented the hardware implementation and the integration results with the firmware and monitor.",
        resultLabel: "Prototype validated on the test bench",
        result: "The SICITE 2026 presentation documents pressure and angular position acquisition using the phenolic-board prototype integrated with ICM. The dedicated printed circuit board was fabricated for the next stage of validation.",
        decisions: [
          { title: "Pressure tied to engine position", text: "The circuit conditions the pressure probe’s analog signal and reads crankshaft position from an encoder. The firmware combines both signals for analysis in the monitor." },
          { title: "Analysis and recording in one interface", text: "ICM brings together pressure-versus-time and pressure-versus-angle plots, cycle analysis and SQLite storage for sessions, samples and indicators." },
          { title: "Operation without the test bench", text: "The simulator uses the same acquisition interface as the application. The AppImage bundles the application and its dependencies for Linux." },
        ],
        diagram: {
          steps: [
            { area: "hardware", label: "Acquisition board", detail: "The schematic includes power, an encoder interface, and analog filtering and level shifting ahead of the STM32.", tech: "KiCad · Encoder · Signal conditioning" },
            { area: "firmware", label: "STM32 firmware", detail: "In the checked-in prototype, the STM32 reads encoder position, samples pressure through the ADC and sends blocks of binary samples over USB.", tech: "STM32F411 · ADC · USB CDC", connection: "Analog signal and pulses" },
            { area: "data", label: "Internal Combustion Monitor", detail: "ICM documents a USB serial reader for IC-HDP/1 in JSON Lines. It also accepts simulated data, plots cycles and records sessions in SQLite.", tech: "Python · Dear PyGui · SQLite", connection: "USB · differing formats" },
          ], note: "The bench demonstration integrated the phenolic-board prototype with the monitor. The firmware and ICM repositories document different USB formats, binary frames and JSON Lines respectively. Compatibility between those specific revisions is still to be confirmed."
        },
      },
    },
  },
  {
    id: "benaled",
    group: "university",
    period: "2026",
    slug: { pt: "benaled", en: "benaled" },
    cover: benaledInterface,
    milestones: ["utfpr"],
    areas: ["hardware", "firmware", "web"],
    technologies: ["ESP32-S3", "ESP-IDF", "WebSocket", "RMT", "WS2812B", "74HC245"],
    images: [
      {
        ...benaledInterface,
        caption: { pt: "Interface web para desenhar na grade que corresponde aos pixels do painel.", en: "Web interface for drawing on the grid that maps to the panel’s pixels." },
      },
      {
        src: "/projects/benaled/painel-demonstracao.jpeg", width: 899, height: 1599,
        alt: { pt: "Protótipo do BenaLed exibindo uma figura clara em uma bancada de demonstração", en: "BenaLed prototype displaying a bright pixel graphic on a demonstration table" },
        caption: { pt: "Painel em funcionamento em uma bancada de demonstração.", en: "The panel running on a demonstration table." },
      },
      {
        src: "/projects/benaled/painel-escudo.jpeg", width: 900, height: 1600,
        alt: { pt: "Painel de LED BenaLed exibindo o escudo do São Paulo Futebol Clube", en: "BenaLed LED panel displaying the São Paulo FC crest" },
        caption: { pt: "Exemplo de imagem colorida exibida no protótipo.", en: "Example of a color image displayed on the prototype." },
      },
    ],
    copy: {
      pt: {
        title: "BenaLed · Painel de LED interativo",
        category: "Projeto universitário · Oficina de Integração",
        summary: "Painel RGB endereçável de 32 × 32 pixels que reproduz desenhos e imagens enviados pelo navegador em tempo real.",
        problem: "Como transformar quatro módulos de LED em uma superfície única de desenho que possa ser usada pelo navegador em uma rede local?",
        solution: "A equipe montou o painel com quatro módulos WS2812B de 16 × 16. O ESP32-S3 cria a rede Wi-Fi, hospeda a interface web e atualiza os 1.024 pixels conforme recebe os quadros.",
        contribution: "Atuei principalmente no firmware do ESP32-S3. Trabalhei na comunicação WebSocket para receber os quadros da interface e no uso do periférico RMT para transmitir os dados aos LEDs. Também projetei o circuito com 74HC245 para adaptar o sinal de dados de 3,3 V para 5 V.",
        origin: "Desenvolvemos o BenaLed na Oficina de Integração da UTFPR Pato Branco, sob orientação de Gustavo Weber Denardin. A equipe também contou com Gladson Andrade dos Santos, Leonardo Brunno Sink Lopes e Matheus Augusto de Paula Oliveira.",
        resultLabel: "Protótipo de 1.024 pixels validado em operação",
        result: "Nos testes funcionais, o protótipo recebeu quadros do navegador e os exibiu no painel montado, com cada pixel na posição correspondente à grade de desenho.",
        decisions: [],
        diagram: {
          steps: [
            { area: "web", label: "Navegador", detail: "A interface usa a mesma grade de 32 × 32 do painel. Imagens, GIFs e vídeos são redimensionados no navegador antes do envio.", tech: "Interface web · Quadros RGB888" },
            { area: "firmware", label: "ESP32-S3", detail: "O firmware recebe quadros binários de 3.072 bytes, coloca-os em fila e remapeia as coordenadas para a ordem física dos quatro módulos. O RMT gera os pulsos de dados com suporte a DMA.", tech: "WebSocket · RMT · DMA", connection: "Quadros binários via WebSocket" },
            { area: "hardware", label: "Painel RGB", detail: "O sinal passa pelo 74HC245 antes de entrar no primeiro módulo. Os quatro módulos WS2812B recebem os dados em cascata.", tech: "74HC245 · WS2812B", connection: "Sinal serial de 3,3 V para 5 V" },
          ],
        },
      },
      en: {
        title: "BenaLed · Interactive LED panel",
        category: "University project · Integration Workshop",
        summary: "A 32 × 32 addressable RGB panel that displays drawings and images sent from a browser in real time.",
        problem: "How could we turn four LED modules into a single drawing surface that people could use from a browser over a local network?",
        solution: "The team assembled the panel from four 16 × 16 WS2812B modules. The ESP32-S3 creates the Wi-Fi network, hosts the web interface and updates all 1,024 pixels as frames arrive.",
        contribution: "I focused on the ESP32-S3 firmware. I worked on WebSocket communication to receive frames from the interface and used the RMT peripheral to transmit data to the LEDs. I also designed the 74HC245 circuit to shift the data signal from 3.3 V to 5 V.",
        origin: "We built BenaLed during the Integration Workshop at UTFPR’s Pato Branco campus, under the supervision of Gustavo Weber Denardin. My teammates were Gladson Andrade dos Santos, Leonardo Brunno Sink Lopes and Matheus Augusto de Paula Oliveira.",
        resultLabel: "1,024-pixel prototype validated in operation",
        result: "In functional tests, the prototype received frames from the browser and displayed them on the assembled panel, with each pixel mapped to its position on the drawing grid.",
        decisions: [],
        diagram: {
          steps: [
            { area: "web", label: "Browser", detail: "The interface uses the same 32 × 32 grid as the panel. The browser resizes images, GIFs and videos before sending them.", tech: "Web interface · RGB888 frames" },
            { area: "firmware", label: "ESP32-S3", detail: "The firmware receives 3,072-byte binary frames, queues them and remaps their coordinates to the physical order of the four modules. The RMT peripheral generates the data pulses with DMA support.", tech: "WebSocket · RMT · DMA", connection: "Binary frames over WebSocket" },
            { area: "hardware", label: "RGB panel", detail: "The signal goes through the 74HC245 before entering the first module. All four WS2812B modules receive the data in a daisy chain.", tech: "74HC245 · WS2812B", connection: "3.3 V to 5 V serial signal" },
          ],
        },
      },
    },
  },
  {
    id: "cubo-led",
    group: "university",
    period: "2023",
    slug: { pt: "cubo-led-8x8x8", en: "8x8x8-led-cube" },
    cover: { ...ledCubePhoto, objectPosition: "center 40%" },
    milestones: ["robotnik"],
    areas: ["hardware"],
    technologies: ["Arduino Mega", "74HC595", "ULN2803"],
    links: [
      { href: "https://sites.google.com/view/projeto-robotnik/projetos/cubo-8x8x8", label: { pt: "Página do cubo na Robotnik", en: "LED cube on the Robotnik website" } },
      { href: "https://github.com/DAINF-PB-Robotnik/Cube-8x8x8", label: { pt: "Repositório da equipe no GitHub", en: "Team repository on GitHub" } },
    ],
    images: [
      {
        ...ledCubePhoto,
        caption: { pt: "Vista em perspectiva do cubo montado. Foto da Robotnik.", en: "Angled view of the assembled cube. Photo by Robotnik." },
      },
      {
        src: "/projects/cubo-led/cubo-robotnik-frente.webp", width: 1600, height: 1286,
        alt: { pt: "Vista frontal do cubo de LED, com display e seletor na base", en: "Front view of the LED cube, with a display and selector knob on the base" },
        caption: { pt: "Vista frontal do cubo montado. Foto da Robotnik.", en: "Front view of the assembled cube. Photo by Robotnik." },
      },
      {
        src: "/projects/cubo-led/placa-frente.jpeg", width: 720, height: 1280,
        alt: { pt: "Frente da placa preta do cubo de LED, com as marcações dos componentes e da matriz", en: "Front of the black LED cube board, showing component and matrix markings" },
        caption: { pt: "Frente da placa fabricada, antes da montagem dos componentes.", en: "Front of the fabricated board before component assembly." },
      },
      {
        src: "/projects/cubo-led/placa-verso.jpeg", width: 720, height: 1280,
        alt: { pt: "Verso da placa do cubo de LED, com os furos de conexão da matriz e dos componentes", en: "Back of the LED cube board, showing through-holes for the matrix and components" },
        caption: { pt: "Verso da placa fabricada.", en: "Back of the fabricated board." },
      },
    ],
    copy: {
      pt: {
        title: "Cubo de LED 8×8×8",
        category: "Extensão universitária · Robotnik",
        summary: "Placa de circuito impresso para o cubo de 512 LEDs do projeto de extensão Robotnik, da UTFPR Pato Branco.",
        problem: "A equipe Robotnik queria demonstrar como a eletrônica e a programação podem gerar padrões de luz tridimensionais.",
        solution: "O Arduino Mega controla as animações. Na placa, oito registradores de deslocamento 74HC595 acionam as 64 colunas, e um ULN2803 seleciona uma das oito camadas por vez. Essa multiplexação permite acender cada um dos 512 LEDs individualmente.",
        contribution: "Minha contribuição foi projetar a placa de circuito impresso (PCI) do cubo. Foi a primeira placa que projetei.",
        resultLabel: "Placa de circuito impresso fabricada",
        result: "A PCI foi fabricada, e a Robotnik documentou o cubo montado em 2023.",
        decisions: [],
      },
      en: {
        title: "8×8×8 LED cube",
        category: "University outreach · Robotnik",
        summary: "Printed circuit board for the 512-LED cube built by Robotnik, an outreach project at UTFPR’s Pato Branco campus.",
        problem: "The Robotnik team wanted to demonstrate how electronics and programming can create three-dimensional light patterns.",
        solution: "An Arduino Mega controls the animations. On the board, eight 74HC595 shift registers drive the 64 columns, and a ULN2803 switches one of the eight layers at a time. Multiplexing lets the circuit light each of the 512 LEDs individually.",
        contribution: "My contribution was designing the cube’s printed circuit board (PCB). It was the first board I designed.",
        resultLabel: "Printed circuit board fabricated",
        result: "The PCB was fabricated, and Robotnik documented the assembled cube in 2023.",
        decisions: [],
      },
    },
  },
  {
    id: "sistema-irrigacao",
    group: "university",
    period: "2021",
    slug: { pt: "sistema-irrigacao-iot", en: "iot-irrigation-system" },
    cover: irrigationControllerPhoto,
    milestones: ["utfpr"],
    areas: ["hardware", "firmware", "cloud"],
    technologies: ["NodeMCU ESP8266", "Arduino IoT Cloud", "Wi-Fi", "Solid Edge"],
    links: [
      { href: "https://eventos.utfpr.edu.br/sei/sei2021/paper/viewFile/7802/4089", label: { pt: "Artigo publicado no SEI-SICITE 2021", en: "Paper published at SEI-SICITE 2021" } },
      { href: "https://github.com/LuizKramer/SistemaIrrigacao", label: { pt: "Código e documentação no GitHub", en: "Source code and documentation on GitHub" } },
    ],
    images: [
      {
        ...irrigationControllerPhoto,
        caption: { pt: "NodeMCU e módulo de relés no gabinete impresso em 3D.", en: "NodeMCU and relay module inside the 3D-printed enclosure." },
      },
      {
        src: "/projects/sistema-irrigacao/controlador-instalado.jpeg", width: 777, height: 1600,
        alt: { pt: "Gabinete azul do circuito de irrigação instalado na parede", en: "Blue irrigation controller enclosure mounted on a wall" },
        caption: { pt: "Gabinete do controlador instalado no local.", en: "Controller enclosure mounted on site." },
      },
      {
        src: "/projects/sistema-irrigacao/valvula-instalada.jpeg", width: 777, height: 1600,
        alt: { pt: "Válvula solenoide instalada entre dois trechos da tubulação de PVC", en: "Solenoid valve installed between two sections of PVC piping" },
        caption: { pt: "Válvula solenoide na tubulação de um dos setores.", en: "Solenoid valve on the pipe serving one irrigation zone." },
      },
      {
        src: "/projects/sistema-irrigacao/valvula-protecao-pvc.jpeg", width: 777, height: 1600,
        alt: { pt: "Válvula solenoide vista por cima, dentro de um tubo de PVC de proteção", en: "Solenoid valve viewed from above inside a protective PVC sleeve" },
        caption: { pt: "Proteção de PVC ao redor de uma das válvulas.", en: "Protective PVC sleeve around one of the valves." },
      },
    ],
    copy: {
      pt: {
        title: "Sistema de irrigação por gotejamento com IoT",
        category: "Extensão universitária · Automação agrícola",
        summary: "Protótipo de código aberto para irrigar hortas por setor, com acionamento pelo celular e início automático em horário programado.",
        problem: "A horta precisava de irrigação diária. Como os setores tinham áreas diferentes, a água precisava ser distribuída por tempos distintos em cada um.",
        solution: "Dividimos a horta em três setores com fitas de gotejo. Um NodeMCU aciona as válvulas solenoides e a bomba por meio de relés. O ciclo pode começar pelo aplicativo ou em um horário definido no firmware.",
        contribution: "Trabalhei no firmware do NodeMCU e documentei a montagem no repositório. Sou o primeiro autor do artigo que descreve o desenvolvimento e a instalação do protótipo.",
        origin: "O trabalho recebeu apoio de uma bolsa de extensão da UTFPR Pato Branco e foi publicado no SEI-SICITE 2021.",
        resultLabel: "Protótipo instalado em 18 canteiros",
        result: "O protótipo foi instalado em uma horta de 200 m² em Guarapuava (PR), com 18 canteiros distribuídos em três setores. As válvulas permitiram controlar separadamente o tempo de irrigação de cada setor.",
        decisions: [],
        diagram: {
          steps: [
            { area: "cloud", label: "Aplicativo", detail: "O painel no celular permite acionar a bomba ou iniciar o ciclo de irrigação. Também mostra a umidade do ar.", tech: "Arduino IoT Cloud" },
            { area: "firmware", label: "Controlador", detail: "O NodeMCU recebe os comandos pela internet e também inicia o ciclo no horário programado. Durante a irrigação, encerra o fluxo em cada setor no tempo definido para ele.", tech: "NodeMCU ESP8266 · Relés", connection: "Comandos pela internet" },
            { area: "hardware", label: "Canteiros", detail: "Uma válvula solenoide controla a passagem de água para as fitas de gotejo de cada setor.", tech: "Válvulas solenoides · Fitas de gotejo", connection: "Acionamento por setor" },
          ],
        },
      },
      en: {
        title: "IoT drip irrigation system",
        category: "University outreach · Agricultural automation",
        summary: "An open-source prototype for irrigating gardens by zone, with mobile control and a scheduled start.",
        problem: "The garden needed daily watering. Its zones differed in size, so each needed a different watering duration.",
        solution: "We divided the garden into three zones with drip tape. A NodeMCU controls the solenoid valves and pump through relays. The cycle can start from the mobile app or at a time set in the firmware.",
        contribution: "I worked on the NodeMCU firmware and documented the build in the repository. I’m the first author of the paper describing the prototype’s development and installation.",
        origin: "The work was supported by an outreach scholarship from UTFPR’s Pato Branco campus and published at SEI-SICITE 2021.",
        resultLabel: "Prototype installed across 18 garden beds",
        result: "We installed the prototype in a 200 m² garden in Guarapuava, Brazil, with 18 beds across three zones. The valves made it possible to control watering duration separately for each zone.",
        decisions: [],
        diagram: {
          steps: [
            { area: "cloud", label: "Mobile app", detail: "The mobile dashboard lets users turn on the pump or start an irrigation cycle. It also displays air humidity.", tech: "Arduino IoT Cloud" },
            { area: "firmware", label: "Controller", detail: "The NodeMCU receives commands over the internet and also starts the cycle at the scheduled time. During the cycle, it stops watering each zone after its configured duration.", tech: "NodeMCU ESP8266 · Relays", connection: "Commands over the internet" },
            { area: "hardware", label: "Garden beds", detail: "A solenoid valve controls the water flow to the drip tape in each zone.", tech: "Solenoid valves · Drip tape", connection: "Zone control" },
          ],
        },
      },
    },
  },
];
