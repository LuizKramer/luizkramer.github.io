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

export const projects: readonly Project[] = [
  {
    id: "piscicultura",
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
        contribution: "Liderei o projeto do orçamento à implementação. Defini a arquitetura, coordenei a equipe e concentrei meu trabalho técnico no firmware, incluindo o desenvolvimento das bibliotecas de comunicação LoRa. Fiz correções e propus melhorias no hardware. Também defini a arquitetura inicial na AWS e comecei a implementá-la. Hoje, outras pessoas da equipe mantêm essa infraestrutura.",
        contributionSummary: "Coordenei a equipe e desenvolvi as bibliotecas de comunicação LoRa.",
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
        diagram: { steps: [
          { area: "hardware", label: "Dispositivos", detail: "Sensores acompanham condições como oxigênio dissolvido e temperatura. Os dispositivos em campo também se conectam a equipamentos como aeradores e alimentadores.", tech: "Sensores · Eletrônica embarcada" },
          { area: "firmware", label: "Gateway", detail: "O gateway agrega as mensagens dos dispositivos e as encaminha para a nuvem. LoRa cobre o enlace em campo e MQTT transporta as mensagens pela internet.", tech: "LoRa · MQTT", connection: "LoRa" },
          { area: "cloud", label: "AWS", detail: "O AWS IoT Core recebe as mensagens, o Lambda processa eventos e o DynamoDB guarda os registros que alimentam o painel.", tech: "IoT Core · Lambda · DynamoDB", connection: "MQTT" },
          { area: "web", label: "Dashboard e app", detail: "A General System acompanha a rede e os alarmes no painel central. O produtor consulta as leituras de cada tanque e controla os equipamentos pela interface web ou pelo app.", tech: "Web: Next.js · React · Amplify", connection: "Dados da plataforma" },
        ], note: "O diagrama segue o caminho das leituras. A plataforma também permite enviar comandos aos equipamentos em campo." },
      },
      en: {
        title: "Aquaculture IoT platform",
        category: "Commercial product",
        summary: "General System tracks installations in a central dashboard, and producers monitor water quality and control pond equipment from their phones.",
        problem: "Operators responsible for several ponds need to track water quality and respond to changes, even when they are away from the equipment.",
        solution: "At Noctua, we built a platform that updates dissolved oxygen and temperature readings every minute. Producers can monitor their ponds in the app, set up aerator automation, operate equipment manually, set timers and manage feeding.",
        contribution: "I led the project from the proposal through implementation. I defined the architecture, coordinated the team and focused my technical work on firmware, including developing the LoRa communication libraries. I made hardware fixes and proposed improvements. I also designed the initial AWS architecture and began implementing it. Other team members now maintain that infrastructure.",
        contributionSummary: "I led the team and developed the LoRa communication libraries.",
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
        diagram: { steps: [
          { area: "hardware", label: "Devices", detail: "Sensors track conditions such as dissolved oxygen and temperature. Field devices also connect to equipment such as aerators and feeders.", tech: "Sensors · Embedded electronics" },
          { area: "firmware", label: "Gateway", detail: "The gateway aggregates device messages and relays them to the cloud. LoRa handles the field link and MQTT carries messages over the internet.", tech: "LoRa · MQTT", connection: "LoRa" },
          { area: "cloud", label: "AWS", detail: "AWS IoT Core receives messages, Lambda processes events and DynamoDB stores the records that feed the dashboard.", tech: "IoT Core · Lambda · DynamoDB", connection: "MQTT" },
          { area: "web", label: "Dashboard and app", detail: "General System tracks the network and alarms in the central dashboard. Producers review readings for each pond and control equipment through the web interface or app.", tech: "Web: Next.js · React · Amplify", connection: "Platform data" },
        ], note: "The diagram follows the readings. The platform can also send commands to field equipment." },
      },
    },
  },
  {
    id: "medidor",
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
        diagram: { steps: [
          { area: "hardware", label: "Instrumentação", detail: "A placa principal condiciona os sinais de tensão. A shield frontal mede a corrente e encaminha os sinais analógicos ao STM32. A instalação em campo usa transformadores de corrente.", tech: "KiCad · Instrumentação trifásica" },
          { area: "firmware", label: "STM32", detail: "O STM32 amostra os sinais e calcula grandezas como tensão, corrente, potência e energia. O processamento acontece no próprio equipamento.", tech: "STM32F411CE · Processamento de sinais", connection: "Sinais analógicos" },
          { area: "firmware", label: "ESP32-C6", detail: "O ESP32 recebe as medições pela serial, atualiza o display e prepara os recursos de medição para envio pela rede.", tech: "Rust · UART · Wi-Fi", connection: "Interface serial" },
          { area: "data", label: "Servidor", detail: "O cliente publica as leituras no servidor IEEE 2030.5, que as disponibiliza para consulta na plataforma Energia PB.", tech: "IEEE 2030.5 · HTTPS", connection: "Wi-Fi / HTTPS" },
        ] },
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
        diagram: { steps: [
          { area: "hardware", label: "Instrumentation", detail: "The main board conditions the voltage signals. The front shield measures current and sends analog signals to the STM32. The field installation uses current transformers.", tech: "KiCad · Three-phase instrumentation" },
          { area: "firmware", label: "STM32", detail: "The STM32 samples signals and calculates quantities such as voltage, current, power and energy. Processing takes place on the meter.", tech: "STM32F411CE · Signal processing", connection: "Analog signals" },
          { area: "firmware", label: "ESP32-C6", detail: "The ESP32 receives the measurements over serial, updates the display and prepares measurement resources for publishing over the network.", tech: "Rust · UART · Wi-Fi", connection: "Serial interface" },
          { area: "data", label: "Server", detail: "The client publishes readings to the IEEE 2030.5 server, where the Energia PB platform makes them available for viewing.", tech: "IEEE 2030.5 · HTTPS", connection: "Wi-Fi / HTTPS" },
        ] },
      },
    },
  },
  {
    id: "combustion-daq",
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
        diagram: { steps: [
          { area: "hardware", label: "Placa de aquisição", detail: "O esquemático reúne alimentação, interface do encoder e filtragem e adequação de nível do sinal analógico antes do STM32.", tech: "KiCad · Encoder · Condicionamento" },
          { area: "firmware", label: "Firmware STM32", detail: "No protótipo versionado, o STM32 lê a posição pelo encoder, converte a pressão pelo ADC e envia amostras binárias em blocos por USB.", tech: "STM32F411 · ADC · USB CDC", connection: "Sinal analógico e pulsos" },
          { area: "data", label: "Internal Combustion Monitor", detail: "O ICM documenta um leitor USB serial para IC-HDP/1 em JSON por linha. Também aceita dados simulados, exibe curvas por ciclo e registra sessões em SQLite.", tech: "Python · Dear PyGui · SQLite", connection: "USB · formatos a conciliar" },
        ], note: "A demonstração em bancada integrou o protótipo em fenolite ao monitor. Os repositórios consultados documentam formatos USB distintos para o firmware e o ICM, respectivamente quadros binários e JSON por linha. A compatibilidade entre essas revisões específicas ainda precisa ser confirmada." },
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
        diagram: { steps: [
          { area: "hardware", label: "Acquisition board", detail: "The schematic includes power, an encoder interface, and analog filtering and level shifting ahead of the STM32.", tech: "KiCad · Encoder · Signal conditioning" },
          { area: "firmware", label: "STM32 firmware", detail: "In the checked-in prototype, the STM32 reads encoder position, samples pressure through the ADC and sends blocks of binary samples over USB.", tech: "STM32F411 · ADC · USB CDC", connection: "Analog signal and pulses" },
          { area: "data", label: "Internal Combustion Monitor", detail: "ICM documents a USB serial reader for IC-HDP/1 in JSON Lines. It also accepts simulated data, plots cycles and records sessions in SQLite.", tech: "Python · Dear PyGui · SQLite", connection: "USB · differing formats" },
        ], note: "The bench demonstration integrated the phenolic-board prototype with the monitor. The firmware and ICM repositories document different USB formats, binary frames and JSON Lines respectively. Compatibility between those specific revisions is still to be confirmed." },
      },
    },
  },
];
