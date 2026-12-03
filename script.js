const LANG_KEY = "cv-language";

const architectureLayers = {
  "pt-BR": {
    frontend: {
      scope: "Interfaces corporativas, portais bancários, aplicativos SaaS multitenant e design systems compartilhados.",
      context: "Itaú Unibanco, Linksis (FarmWay e Safrion), Banco Modal, Auto Catalog e YeLeads.",
      stack: "Angular · Next.js · React · Vue.js · TypeScript · Tailwind CSS · Design Systems",
    },
    backend: {
      scope: "Sistemas financeiros críticos, APIs RESTful em Clean e Hexagonal Architecture, rotinas batch (Control-M) e plataformas SaaS multitenant.",
      context: "Cartões e Custódia (Itaú Unibanco), FarmWay e Safrion (Linksis), Banco Modal, Hub e MotorHub.",
      stack: "C# · .NET 8 · ASP.NET Core · VB.NET · Java · Spring Boot · Node.js · Fastify · EF Core · Dapper · Drizzle",
    },
    messaging: {
      scope: "Arquitetura orientada a eventos, processamento assíncrono de alta concorrência e filas com rate limiting e controle de backpressure.",
      context: "Modernização em nuvem no Itaú Unibanco e pipeline distribuído CaptLeads.",
      stack: "Apache Kafka (consumers e producers) · AWS SQS · AWS SNS · Cloudflare Queues · RabbitMQ",
    },
    cloud: {
      scope: "Modernização em nuvem na AWS, serviços Edge em Cloudflare Workers e engenharia de IA aplicada: agente local com RAG SQLite FTS5/BM25, índice estático de código pub/sub, hooks guardrail, orquestração de subagentes e MCP.",
      context: "Itaú Unibanco (AWS ECS/Lambda/Glue/Athena), Safrion (Terraform), Agente Atlas e ecossistema YE-Labs.",
      stack: "AWS ECS/Lambda/Glue · Cloudflare Workers/D1 · SQLite FTS5/BM25 · Subagents · PreToolUse Guardrails · MCP · Google Gemini",
    },
    obs: {
      scope: "Sustentação em tempo real, estratégias de cache, controle de concorrência em banco e resolução ativa de incidentes.",
      context: "Operações críticas de alto volume em SQL Server, DynamoDB, PostgreSQL e telemetria contínua de produção.",
      stack: "SQL Server · Amazon DynamoDB · PostgreSQL · MySQL · Redis · Datadog · Splunk · Grafana · CloudWatch · Azure Metrics",
    },
  },
  en: {
    frontend: {
      scope: "Enterprise interfaces, banking portals, multi-tenant SaaS applications, and shared design systems.",
      context: "Itaú Unibanco, Linksis (FarmWay and Safrion), Banco Modal, Auto Catalog, and YeLeads.",
      stack: "Angular · Next.js · React · Vue.js · TypeScript · Tailwind CSS · Design Systems",
    },
    backend: {
      scope: "Critical financial systems, Clean and Hexagonal Architecture APIs, Control-M batch jobs, and multi-tenant SaaS platforms.",
      context: "Cards & Custody (Itaú Unibanco), FarmWay & Safrion (Linksis), Banco Modal, Hub, and MotorHub.",
      stack: "C# · .NET 8 · ASP.NET Core · VB.NET · Java · Spring Boot · Node.js · Fastify · EF Core · Dapper · Drizzle",
    },
    messaging: {
      scope: "Event-driven architecture, high-concurrency asynchronous processing, and rate-limited queues with backpressure control.",
      context: "Cloud modernization at Itaú Unibanco and the distributed CaptLeads pipeline.",
      stack: "Apache Kafka (consumers and producers) · AWS SQS · AWS SNS · Cloudflare Queues · RabbitMQ",
    },
    cloud: {
      scope: "AWS cloud-native modernization, Edge services on Cloudflare Workers, and applied AI engineering: local SQLite FTS5/BM25 RAG agent, static pub/sub code indexing, guardrail hooks, multi-subagent orchestration, and MCP.",
      context: "Itaú Unibanco (AWS ECS/Lambda/Glue/Athena), Safrion (Terraform), Atlas Agent, and YE-Labs ecosystem.",
      stack: "AWS ECS/Lambda/Glue · Cloudflare Workers/D1 · SQLite FTS5/BM25 · Subagents · PreToolUse Guardrails · MCP · Google Gemini",
    },
    obs: {
      scope: "Real-time production support, caching strategies, database concurrency control, and active incident resolution.",
      context: "High-throughput operations across SQL Server, DynamoDB, PostgreSQL, and continuous production telemetry.",
      stack: "SQL Server · Amazon DynamoDB · PostgreSQL · MySQL · Redis · Datadog · Splunk · Grafana · CloudWatch · Azure Metrics",
    },
  },
};

const translations = {
  "pt-BR": {
    pageTitle: "Breno Fortunato | Engenharia Full Stack (.NET, TypeScript, AWS)",
    skipToContent: "Pular para o conteúdo principal",
    primaryNav: "Navegação principal",
    langSwitchAria: "Idioma do currículo",
    navArchitecture: "Arquitetura",
    navExperience: "Experiência",
    navProjects: "Projetos",
    navSkills: "Competências",
    navContact: "Contato",
    heroRole: "Desenvolvedor Full Stack (.NET, TypeScript e AWS)",
    heroThesis:
      "Desenvolvedor desde 2019 atuando em sistemas financeiros críticos de alto volume (Itaú Unibanco e Banco Modal), APIs em .NET, Java e Node.js, interfaces em Angular e Next.js, mensageria com Kafka/SQS, cloud AWS/Cloudflare Edge e engenharia de IA aplicada (RAG, orquestração de subagentes e MCP).",
    printCv: "Salvar currículo em PDF",
    printContactAria: "Contato para impressão",
    printPortfolioLabel: "Portfólio e projetos:",
    archTitle: "Topologia de sistemas em produção",
    archHint: "Selecione uma camada para inspecionar a atuação real",
    archNodesAria: "Camadas de arquitetura",
    nodeFrontendTitle: "Interfaces e Design Systems",
    nodeBackendTitle: "APIs e Core",
    nodeMessagingTitle: "Eventos e Filas",
    nodeCloudTitle: "Cloud, Edge e IA",
    nodeObsTitle: "Dados e Observabilidade",
    inspectorScopeLabel: "Atuação em produção",
    inspectorContextLabel: "Contexto de entrega",
    inspectorStackLabel: "Tecnologias aplicadas",
    sectionExperience: "Experiência",
    experienceNote: "2019 até o momento",
    timelineNavAria: "Linha do tempo profissional",
    tlPeriod1: "2023–Atual",
    exp1Title: "Desenvolvedor Backend (.NET / Java / AWS)",
    exp1Org: "NTT DATA, alocado no Itaú Unibanco · Uberlândia, MG",
    exp1Period: "Jul 2023 a Atual",
    exp1Summary:
      "Desenvolvimento, modernização e sustentação de sistemas críticos de alto volume e alta concorrência nas comunidades de Cartões e Custódia.",
    exp1Point1:
      "Automações On-Premises e processamento crítico: desenvolvimento de automações, rotinas batch (Control-M), crawlers e integrações Web/Mainframe em .NET e VB.NET para transações financeiras (baixa, estorno e financiamento de veículos), reduzindo expressivamente o trabalho manual.",
    exp1Point2:
      "Modernização em AWS Cloud: evolução e sustentação de microsserviços, APIs e fluxos orientados a eventos construídos em Java com Spring Boot, integrados a Angular, Apache Kafka (consumers e producers), AWS SQS/SNS, AWS ECS com Load Balancer e Amazon DynamoDB.",
    exp1Point3:
      "Engenharia de dados e serverless: criação e manutenção de AWS Lambdas e AWS Glue Jobs em Python para pipelines de dados, além de consultas e análises em AWS Athena.",
    exp1Point4:
      "Observabilidade, performance e CI/CD: gestão de aplicações com alto volume de dados, estratégias de cache, controle de concorrência em SQL Server, monitoramento em tempo real e resolução de incidentes com Datadog, Splunk, Grafana e CloudWatch, além de esteiras CI/CD com GitHub Actions e Docker.",
    exp2Title: "Desenvolvedor Full Stack (.NET / Angular / TypeScript)",
    exp2Org: "Linksis · Patos de Minas, MG",
    exp2Period: "Fev 2023 a Jun 2023",
    exp2Summary:
      "Evolução e sustentação da plataforma agrícola FarmWay e contribuição na concepção arquitetural da nova plataforma SaaS de crédito agrícola (Safrion).",
    exp2Point1:
      "Backend e APIs (.NET): evolução da API FarmWay em Clean Architecture com ASP.NET Core, Entity Framework Core e Dapper para queries complexas em SQL Server, cache customizado em repositórios, soft delete centralizado e integração agronômica (Agriq) cobrindo planejamento de safras, estoque e ordens de serviço.",
    exp2Point2:
      "Frontend e DevOps: construção e manutenção de interfaces reativas em Angular com schematics próprios e suporte multilíngue (i18n PT/ES), telemetria via Azure Metrics e entregas contínuas no Azure DevOps.",
    exp2Point3:
      "Plataforma de crédito agrícola (Safrion): participação na arquitetura do marketplace transacional conectando produtores rurais, fornecedores e parceiros financeiros, estruturado com NestJS (arquitetura hexagonal), Next.js, React, PostgreSQL, design system compartilhado e infraestrutura AWS (ECS Fargate, Step Functions e Terraform).",
    exp3Title: "Desenvolvedor Full Stack (.NET / Vue.js)",
    exp3Org: "Banco Modal, Squad Tesouraria · Rio de Janeiro, RJ",
    exp3Period: "Out 2021 a Jan 2023",
    exp3Summary:
      "Desenvolvimento e sustentação de sistemas para a Squad de Tesouraria em banco de investimentos, atuando tanto na construção de interfaces web modernas quanto na manutenção de aplicações legadas críticas.",
    exp3Point1:
      "Backend e sistemas financeiros: desenvolvimento e sustentação de serviços e aplicações em .NET e .NET Framework, incluindo sistemas em ASP.NET Web Forms e Windows Forms voltados às rotinas operacionais da Tesouraria.",
    exp3Point2:
      "Frontend e mensageria: construção e manutenção de telas web em Vue.js e integração assíncrona de fluxos financeiros com filas no RabbitMQ.",
    exp4Title: "Programa de Aceleração em Engenharia de Software",
    exp4Org: "Vaivoa · Academia de Tecnologia do Banco Modal (modalmais)",
    exp4Period: "Jul 2021 a Jun 2022",
    exp4Summary:
      "Programa intensivo de aceleração de carreira e formação técnica promovido pelo Banco Modal / modalmais, abrangendo desenvolvimento backend e frontend, arquitetura de software, microsserviços, filas/mensageria, SQL e cloud, sendo selecionado entre os destaques da turma para integrar os squads de engenharia do banco.",
    exp5Title: "Desenvolvedor .NET Full Stack Júnior",
    exp5Org: "Interação Tecnologia (Plataforma Apporteira) · Uberlândia, MG",
    exp5Period: "Mar 2019 a Jul 2021",
    exp5Summary:
      "Desenvolvimento, sustentação e evolução da plataforma digital Apporteira (serviços sindicais online, emissão documental e soluções para produtores rurais vinculados à FAEG/SENAR) e projetos de atendimento automatizado.",
    exp5Point1:
      "Web, APIs e sustentação: desenvolvimento de telas, manutenção evolutiva e APIs REST em .NET e Razor Pages, com versionamento e gestão de código no TFS (Team Foundation Server).",
    exp5Point2:
      "Integrações bancárias e atendimento: integração via SOAP com o Banco do Brasil para geração e controle de boletos, integração com serviços da FAEG e SENAR na plataforma Apporteira e implementação de chatbots com IA.",
    sectionProjects: "Projetos e sistemas autorais",
    projectsNote: "Produtos e arquiteturas construídos no laboratório independente YE-Labs e em .NET",
    hubViewLegend: "Alternar tela do ecossistema Auto Catalog e Hub",
    tabHubCp: "Control Plane",
    tabHubStore: "Vitrine",
    tabHubCrm: "Funil CRM",
    tabArch: "Arquitetura",
    captionHubCp: "YE-Labs Hub Control Plane: governança centralizada de instâncias, kill-switch e auditoria.",
    captionHubStore: "Auto Catalog: vitrine automotiva de alta conversão rodando na Edge com filtros instantâneos.",
    captionHubCrm: "Auto Catalog Admin: funil Kanban de leads, conversão e tempo médio de atendimento.",
    captionHubArch: "Arquitetura Hub + Auto Catalog: licenciamento PULL, kill-switch e webhooks idempotentes (Stripe e Asaas).",
    yeleadsViewLegend: "Alternar tela do YeLeads CRM",
    tabYeleadsDash: "Dashboard Executivo",
    tabYeleadsTeam: "Gestão de Leads",
    captionYeleadsDash: "YeLeads: painel executivo multitenant com métricas por vendedor, RBAC e gestão de assentos.",
    captionYeleadsTeam: "YeLeads: auditoria consolidada e redistribuição rápida de carteira em equipe.",
    captionYeleadsArch: "Arquitetura YeLeads: Edge SSR em Cloudflare Workers + D1, BetterAuth, matriz RBAC e metering de assentos.",
    captionCaptleads: "Arquitetura real dos 3 serviços do CaptLeads: control plane + Inngest, fila Edge sequencial, gateway WhatsApp/Chatwoot e agente stateful 1:1.",
    captionAtlas: "Arquitetura local do Atlas: guardrail PreToolUse, roteamento de domínio, RAG lexical FTS5/BM25, índice estático pub/sub e orquestração de subagentes.",
    captionSdlc: "Orquestrador autônomo de SDLC: gates 0-token, ledger serial, CLI determinística sobre GitHub Projects V2 e execução multi-agente em worktree isolado.",
    zoomAria: "Ampliar captura de tela do projeto",
    zoomDiagram: "Ampliar",
    closePreview: "Fechar",
    proj1Title: "Auto Catalog e Control Plane (YE-Labs Hub)",
    proj1Desc:
      "Ecossistema SaaS em produção na Edge combinando duas aplicações integradas: o Auto Catalog (plataforma de catálogo automotivo com busca avançada, comparador, painel de estoque e CRM Kanban) e o YE-Labs Hub, um Control Plane centralizado que governa o ciclo de vida e o licenciamento PULL de todos os projetos da YE-Labs com kill-switch contra inadimplência, RBAC, 2FA (TOTP), trilha de auditoria e webhooks idempotentes de cobrança (Stripe e Asaas).",
    proj2Title: "YeLeads: CRM Multitenant na Edge",
    proj2Desc:
      "CRM multitenant desenvolvido sobre Cloudflare Workers e D1 para operação comercial em equipes. Inclui dashboard executivo com métricas de conversão e pontualidade, matriz granular de papéis e permissões (RBAC), redistribuição de leads em lote, controle de assentos atrelado a planos recorrentes e cobertura E2E com Playwright.",
    proj3Title: "CaptLeads: Ecossistema Distribuído em 3 Serviços + IA Multimodal",
    proj3Desc:
      "Sistema distribuído composto por três serviços integrados: capt-leads (Next.js + PostgreSQL + Inngest com workflows duráveis de 6 etapas, auditoria visual via Gemini Vision, proteção SSRF hop-a-hop e tokens criptografados em AES-256-GCM), capt-leads-queue (Cloudflare Worker + Queues com delay progressivo, concorrência 1 para rate-shaping na Evolution API e webhook de reconciliação timing-safe) e capt-leads-dealer (Fastify v5 stateful no WhatsApp com cache de idempotência, debounce de 5s, compreensão de áudio OGG/Opus via Gemini, guardrails determinísticos e handover automático para humanos no Chatwoot).",
    proj4Title: "Atlas: Agente de Engenharia com RAG Local e Índice de Código",
    proj4Desc:
      "Criado para acelerar o trabalho diário de engenharia em um ecossistema bancário de pós-venda de grande porte, onde varrer dezenas de repositórios a cada dúvida desperdiça contexto e tempo. Construído 100% local com zero dependências externas (Python stdlib e SQLite FTS5/BM25 com reindexação SHA-256) por requisitos de segurança corporativa e precisão em identificadores exatos. Traz roteamento por domínio, índice estático de código sem compilação que mapeia endpoints, @KafkaListener, @SqsListener e @FeignClient entre repositórios (top-1 em 10/12 consultas e saída ~8x menor que grep), detecção de defasagem contra o HEAD do Git, hook guardrail PreToolUse e skills com orquestração de subagentes.",
    projSdlcTitle: "Orquestrador Autônomo de Issues e Code Review (GitHub SDLC)",
    projSdlcDesc:
      "Sistema pessoal de automação de engenharia que orquestra o ciclo completo de issues, Pull Requests e code reviews no GitHub Projects V2 combinando Hermes Agent e Antigravity CLI. Utiliza gates determinísticos de custo zero (o agente só acorda quando há trabalho real), jobs puros no_agent com prova de entrega auditada em SQLite (executions.db), serialização via ledger persistente e ponte CLI Python (26 comandos sobre GraphQL e gh CLI). A implementação é delegada a subagentes especializados (issue-analyst, code-developer e code-reviewer) sempre em git worktree isolado, sob guardrails rígidos de branch/CI e escalada humana via Telegram em regras de negócio ambíguas.",
    proj5Title: "MotorHub: API SaaS Multitenant (.NET 8)",
    proj5Desc:
      "API backend em .NET 8 estruturada em Clean Architecture (Domain, Application, Infrastructure e API) para gestão de estoque automotivo e captação de leads, com isolamento de tenants por subdomínio, autenticação JWT, assinaturas recorrentes via Stripe, tratamento global de exceções e observabilidade com Serilog.",
    sectionSkills: "Competências",
    skillsNote: "Stack técnica e engenharia",
    skillBackend: "Backend e Arquitetura",
    skillFrontend: "Frontend e Design Systems",
    skillCloud: "Cloud, Edge, Mensageria e Dados",
    skillOps: "IA Aplicada, Observabilidade, QA e Segurança",
    sectionEducation: "Formação e Idiomas",
    eduTitle: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    eduOrg: "Centro Universitário Una · Uberlândia, MG",
    eduPeriod: "Fev 2019 a Dez 2021 · Concluído",
    langPtName: "Português",
    langPtLevel: "Nativo / Fluente",
    langEnName: "Inglês",
    langEnLevel: "Básico (leitura técnica)",
    sectionContact: "Contato direto",
    contactNote:
      "Aberto a oportunidades em engenharia de software sênior, sistemas distribuídos (.NET, TypeScript e AWS) e arquitetura full stack.",
    labelLocation: "Localização",
    labelProfiles: "Perfis",
    copyEmail: "Copiar",
    copiedEmail: "Copiado",
    copiedAnnouncement: "E-mail brenosilvafortunato@gmail.com copiado para a área de transferência.",
    footerNote: "Breno Fortunato · Uberlândia, MG · 2026",
  },
  en: {
    pageTitle: "Breno Fortunato | Full Stack Engineering (.NET, TypeScript, AWS)",
    skipToContent: "Skip to main content",
    primaryNav: "Primary navigation",
    langSwitchAria: "Resume language",
    navArchitecture: "Architecture",
    navExperience: "Experience",
    navProjects: "Projects",
    navSkills: "Skills",
    navContact: "Contact",
    heroRole: "Full Stack Software Engineer (.NET, TypeScript & AWS)",
    heroThesis:
      "Software developer since 2019 working on high-volume critical financial systems (Itaú Unibanco and Banco Modal), .NET, Java, and Node.js APIs, Angular and Next.js interfaces, Kafka/SQS messaging, AWS & Cloudflare Edge cloud, and applied AI engineering (RAG, subagent orchestration, and MCP).",
    printCv: "Save resume as PDF",
    printContactAria: "Print contact details",
    printPortfolioLabel: "Portfolio & projects:",
    archTitle: "Production systems topology",
    archHint: "Select any layer to inspect real production scope",
    archNodesAria: "Architecture layers",
    nodeFrontendTitle: "Interfaces & Design Systems",
    nodeBackendTitle: "APIs & Core",
    nodeMessagingTitle: "Events & Queues",
    nodeCloudTitle: "Cloud, Edge & AI",
    nodeObsTitle: "Data & Observability",
    inspectorScopeLabel: "Production scope",
    inspectorContextLabel: "Delivery context",
    inspectorStackLabel: "Applied technologies",
    sectionExperience: "Experience",
    experienceNote: "2019 to present",
    timelineNavAria: "Career timeline",
    tlPeriod1: "2023–Present",
    exp1Title: "Backend Developer (.NET / Java / AWS)",
    exp1Org: "NTT DATA, allocated at Itaú Unibanco · Uberlândia, MG",
    exp1Period: "Jul 2023 to Present",
    exp1Summary:
      "Development, cloud modernization, and support of high-volume, high-concurrency critical financial systems across Cards and Custody domains.",
    exp1Point1:
      "On-premises automation and critical processing: built automations, batch jobs (Control-M), crawlers, and Web/Mainframe integrations in .NET and VB.NET for financial transactions (settlement, chargeback, vehicle financing), substantially reducing manual work.",
    exp1Point2:
      "AWS Cloud modernization: evolved and maintained cloud-native microservices, APIs, and event-driven flows built with Java and Spring Boot, integrated with Angular, Apache Kafka (consumers and producers), AWS SQS/SNS, AWS ECS with Load Balancer, and Amazon DynamoDB.",
    exp1Point3:
      "Data engineering and serverless: created and maintained AWS Lambdas and Python AWS Glue Jobs for data pipelines, alongside analytical queries using AWS Athena.",
    exp1Point4:
      "Observability, performance, and CI/CD: managed high-throughput applications, caching strategies, SQL Server concurrency control, real-time monitoring and incident resolution via Datadog, Splunk, Grafana, and CloudWatch, plus CI/CD pipelines with GitHub Actions and Docker.",
    exp2Title: "Full Stack Developer (.NET / Angular / TypeScript)",
    exp2Org: "Linksis · Patos de Minas, MG",
    exp2Period: "Feb 2023 to Jun 2023",
    exp2Summary:
      "Evolution and support of the FarmWay agribusiness platform alongside architectural contributions to the next-generation agricultural credit SaaS platform (Safrion).",
    exp2Point1:
      "Backend and APIs (.NET): evolved the FarmWay Clean Architecture ASP.NET Core API using Entity Framework Core and Dapper for high-performance SQL Server queries, custom repository caching, centralized soft deletes, and Agriq agronomy integration covering crop planning, inventory, and service orders.",
    exp2Point2:
      "Frontend and DevOps: built and maintained reactive Angular interfaces with custom schematics and bilingual support (PT/ES i18n), telemetry via Azure Metrics, and continuous delivery on Azure DevOps.",
    exp2Point3:
      "Agricultural credit SaaS platform (Safrion): contributed to the architecture of a multi-actor transactional marketplace connecting farmers, suppliers, and financial partners using NestJS (hexagonal architecture), Next.js, React, PostgreSQL, a shared design system, and AWS infrastructure (ECS Fargate, Step Functions, Terraform).",
    exp3Title: "Full Stack Developer (.NET / Vue.js)",
    exp3Org: "Banco Modal, Treasury Squad · Rio de Janeiro, RJ",
    exp3Period: "Oct 2021 to Jan 2023",
    exp3Summary:
      "Software development and production support for the Treasury Squad at an investment bank, spanning modern web interfaces and mission-critical legacy systems.",
    exp3Point1:
      "Backend and financial systems: developed and maintained services and applications in .NET and .NET Framework, including ASP.NET Web Forms and Windows Forms systems supporting core Treasury operations.",
    exp3Point2:
      "Frontend and messaging: built and maintained Vue.js web screens and asynchronous financial workflow integrations over RabbitMQ queues.",
    exp4Title: "Software Engineering Acceleration Program",
    exp4Org: "Vaivoa · Banco Modal (modalmais) Tech Academy",
    exp4Period: "Jul 2021 to Jun 2022",
    exp4Summary:
      "Intensive career acceleration and engineering training program run by Banco Modal / modalmais covering backend and frontend development, software architecture, microservices, message queues, SQL, and cloud, earning selection among top-performing cohort graduates to join the bank's engineering squads.",
    exp5Title: "Junior .NET Full Stack Developer",
    exp5Org: "Interação Tecnologia (Apporteira Platform) · Uberlândia, MG",
    exp5Period: "Mar 2019 to Jul 2021",
    exp5Summary:
      "Development, maintenance, and evolution of the Apporteira digital platform (online rural union services, document issuance, and solutions for farmers linked to FAEG/SENAR) plus automated customer support.",
    exp5Point1:
      "Web, APIs, and support: built frontend screens, REST APIs, and ongoing maintenance in .NET and Razor Pages with source control managed in TFS (Team Foundation Server).",
    exp5Point2:
      "Banking integrations and rural ecosystem: implemented Banco do Brasil SOAP integration for boleto generation and billing, integrated FAEG and SENAR services in Apporteira, and delivered AI customer-service chatbots.",
    sectionProjects: "Projects & original systems",
    projectsNote: "Products and architectures built in the independent YE-Labs engineering lab and .NET",
    hubViewLegend: "Switch Auto Catalog and Hub screen preview",
    tabHubCp: "Control Plane",
    tabHubStore: "Storefront",
    tabHubCrm: "CRM Funnel",
    tabArch: "Architecture",
    captionHubCp: "YE-Labs Hub Control Plane: centralized instance lifecycle, kill-switch, and audit trail.",
    captionHubStore: "Auto Catalog: high-conversion automotive storefront running on the Edge with instant filtering.",
    captionHubCrm: "Auto Catalog Admin: Kanban lead funnel, conversion metrics, and response SLA tracking.",
    captionHubArch: "Hub + Auto Catalog architecture: PULL licensing, kill-switch, and idempotent billing webhooks (Stripe and Asaas).",
    yeleadsViewLegend: "Switch YeLeads CRM screen preview",
    tabYeleadsDash: "Executive Dashboard",
    tabYeleadsTeam: "Lead Management",
    captionYeleadsDash: "YeLeads: multi-tenant executive analytics with per-rep metrics, RBAC, and seat management.",
    captionYeleadsTeam: "YeLeads: consolidated team lead auditing and batch portfolio reassignment.",
    captionYeleadsArch: "YeLeads architecture: Edge SSR on Cloudflare Workers + D1, BetterAuth, RBAC matrix, and seat metering.",
    captionCaptleads: "Actual 3-service CaptLeads architecture: control plane + Inngest, sequential Edge queue, WhatsApp/Chatwoot gateway, and stateful 1:1 agent.",
    captionAtlas: "Local Atlas architecture: PreToolUse guardrail, domain routing, FTS5/BM25 lexical RAG, static pub/sub code index, and subagent orchestration.",
    captionSdlc: "Autonomous SDLC orchestrator: zero-token gates, serialized ledger, deterministic GitHub Projects V2 CLI, and multi-agent execution in isolated worktrees.",
    zoomAria: "Expand project screenshot",
    zoomDiagram: "Expand",
    closePreview: "Close",
    proj1Title: "Auto Catalog & Control Plane (YE-Labs Hub)",
    proj1Desc:
      "Edge SaaS ecosystem pairing two integrated applications: Auto Catalog (automotive storefront with advanced filtering, vehicle comparison, inventory admin, and Kanban CRM) and YE-Labs Hub, a centralized Control Plane governing instance lifecycles and PULL licensing across YE-Labs projects with delinquency kill-switch, RBAC, 2FA (TOTP), audit trail, and idempotent billing webhooks (Stripe and Asaas).",
    proj2Title: "YeLeads: Multi-Tenant Edge CRM",
    proj2Desc:
      "Multi-tenant CRM built on Cloudflare Workers and D1 for commercial teams. Features an executive dashboard with conversion and SLA metrics, granular RBAC roles matrix, batch lead reassignment, seat-based subscription enforcement, and Playwright E2E test coverage.",
    proj3Title: "CaptLeads: 3-Service Distributed Ecosystem + Multimodal AI",
    proj3Desc:
      "Distributed system spanning three coordinated services: capt-leads (Next.js + PostgreSQL + Inngest 6-step durable workflows, Gemini Vision visual audits, hop-by-hop SSRF protection, and AES-256-GCM secret encryption), capt-leads-queue (Cloudflare Worker + Queues with progressive jitter, strict concurrency=1 rate-shaping into Evolution API, and timing-safe delivery status callbacks), and capt-leads-dealer (stateful Fastify v5 WhatsApp agent with idempotency caching, 5s debounce, OGG/Opus audio understanding via Gemini, deterministic guardrails, and automatic human handover in Chatwoot).",
    proj4Title: "Atlas: Engineering Agent with Local RAG & Static Code Index",
    proj4Desc:
      "Built to accelerate daily engineering across a large-scale banking post-sales ecosystem where scanning dozens of repositories per question wastes context and time. Engineered 100% locally with zero external dependencies (Python stdlib and SQLite FTS5/BM25 with SHA-256 incremental reindexing) for corporate security compliance and exact-identifier precision. Features domain routing, a compilation-free static code index mapping endpoints, @KafkaListener, @SqsListener, and @FeignClient across repositories (top-1 in 10/12 queries with ~8x smaller output than grep), Git HEAD freshness detection, PreToolUse scope guardrails, and subagent orchestration skills.",
    projSdlcTitle: "Autonomous Issue & Code Review Orchestrator (GitHub SDLC)",
    projSdlcDesc:
      "Personal engineering automation system orchestrating the end-to-end issue, Pull Request, and code review lifecycle on GitHub Projects V2 with Hermes Agent and Antigravity CLI. Uses zero-cost deterministic gates (the LLM wakes only when real work exists), pure no_agent jobs with delivery proof audited in SQLite (executions.db), serialized persistent ledger claiming, and a 26-command Python CLI over GraphQL and gh CLI. Implementation is delegated to specialized subagents (issue-analyst, code-developer, code-reviewer) strictly inside isolated git worktrees under branch/CI guardrails with Telegram human escalation on ambiguous business rules.",
    proj5Title: "MotorHub: Multi-Tenant Automotive API (.NET 8)",
    proj5Desc:
      "Backend API in .NET 8 structured with Clean Architecture (Domain, Application, Infrastructure, and API) for dealership inventory and lead management, featuring subdomain tenant isolation, JWT authentication, Stripe subscriptions, global exception handling, and Serilog observability.",
    sectionSkills: "Skills",
    skillsNote: "Technical stack and engineering",
    skillBackend: "Backend & Architecture",
    skillFrontend: "Frontend & Design Systems",
    skillCloud: "Cloud, Edge, Messaging & Data",
    skillOps: "Applied AI, Observability, QA & Security",
    sectionEducation: "Education & Languages",
    eduTitle: "Associate Degree in Systems Analysis and Development",
    eduOrg: "Centro Universitário Una · Uberlândia, MG",
    eduPeriod: "Feb 2019 to Dec 2021 · Completed",
    langPtName: "Portuguese",
    langPtLevel: "Native / Fluent",
    langEnName: "English",
    langEnLevel: "Basic (technical reading)",
    sectionContact: "Direct contact",
    contactNote:
      "Open to senior software engineering opportunities across distributed systems (.NET, TypeScript, and AWS) and full stack architecture.",
    labelLocation: "Location",
    labelProfiles: "Profiles",
    copyEmail: "Copy",
    copiedEmail: "Copied",
    copiedAnnouncement: "Email brenosilvafortunato@gmail.com copied to clipboard.",
    footerNote: "Breno Fortunato · Uberlândia, MG · 2026",
  },
};

const announcer = document.getElementById("live-announcer");
const siteHeader = document.getElementById("site-header");
let currentLang = "pt-BR";
let activeLayer = "backend";

function announce(message) {
  if (!announcer) return;
  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

/* Header scrolled surface separation */
function updateHeaderScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}
window.addEventListener("scroll", updateHeaderScroll, { passive: true });
updateHeaderScroll();

/* Interactive Architecture Topology Inspector */
const archNodes = Array.from(document.querySelectorAll(".arch-node"));
const archInspector = document.getElementById("arch-inspector");
const inspectorScope = document.getElementById("inspector-scope");
const inspectorContext = document.getElementById("inspector-context");
const inspectorStack = document.getElementById("inspector-stack");

function renderLayer(layerKey) {
  const layerData =
    architectureLayers[currentLang]?.[layerKey] ?? architectureLayers["pt-BR"].backend;
  activeLayer = layerKey;

  archNodes.forEach((node) => {
    const isMatch = node.dataset.layer === layerKey;
    node.setAttribute("aria-selected", String(isMatch));
    if (isMatch && archInspector) {
      archInspector.setAttribute("aria-labelledby", node.id);
    }
  });

  if (inspectorScope) inspectorScope.textContent = layerData.scope;
  if (inspectorContext) inspectorContext.textContent = layerData.context;
  if (inspectorStack) inspectorStack.textContent = layerData.stack;
}

archNodes.forEach((node, index) => {
  node.addEventListener("click", () => {
    if (node.dataset.layer) {
      renderLayer(node.dataset.layer);
    }
  });

  node.addEventListener("keydown", (event) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % archNodes.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + archNodes.length) % archNodes.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = archNodes.length - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      const target = archNodes[nextIndex];
      target.focus();
      if (target.dataset.layer) {
        renderLayer(target.dataset.layer);
      }
    }
  });
});

/* Real Project Screenshot & Architecture Diagram Switchers */
function bindViewSwitcher(radioName, screenBtnId, diagramId, captionId) {
  const screenBtn = document.getElementById(screenBtnId);
  const shots = screenBtn ? Array.from(screenBtn.querySelectorAll(".screen-shot")) : [];
  const diagram = document.getElementById(diagramId);
  const caption = document.getElementById(captionId);
  const radios = document.querySelectorAll(`input[name="${radioName}"]`);

  function syncActiveView() {
    const checked = document.querySelector(`input[name="${radioName}"]:checked`);
    if (!checked || !screenBtn || !caption) return;

    const isDiagram = checked.value.startsWith("diagram:");
    if (isDiagram) {
      screenBtn.hidden = true;
      if (diagram) diagram.hidden = false;
    } else {
      screenBtn.hidden = false;
      if (diagram) diagram.hidden = true;
      shots.forEach((shot) => {
        shot.classList.toggle("is-active", shot.dataset.viewSrc === checked.value);
      });
    }

    const captionKey = checked.getAttribute("data-caption-key");
    if (captionKey) {
      caption.setAttribute("data-i18n", captionKey);
      const dict = translations[currentLang] ?? translations["pt-BR"];
      if (typeof dict[captionKey] === "string") {
        caption.textContent = dict[captionKey];
      }
    }
  }

  radios.forEach((radio) => {
    radio.addEventListener("change", syncActiveView);
  });

  return syncActiveView;
}

const syncHubView = bindViewSwitcher(
  "hub-view",
  "hub-screen-btn",
  "hub-arch-diagram",
  "hub-preview-caption"
);
const syncYeleadsView = bindViewSwitcher(
  "yeleads-view",
  "yeleads-screen-btn",
  "yeleads-arch-diagram",
  "yeleads-preview-caption"
);

/* Pre-decode project tab screenshots once the Projects band nears the viewport */
const projectsSection = document.getElementById("projetos");
const projectShots = Array.from(document.querySelectorAll(".screen-shot"));

function warmProjectScreenshots() {
  projectShots.forEach((shot) => {
    shot.loading = "eager";
    if (typeof shot.decode === "function") {
      shot.decode().catch(() => {});
    }
  });
}

if (projectsSection && projectShots.length > 0 && "IntersectionObserver" in window) {
  const preloadObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        warmProjectScreenshots();
        preloadObserver.disconnect();
      }
    },
    { rootMargin: "600px 0px" }
  );
  preloadObserver.observe(projectsSection);
} else {
  warmProjectScreenshots();
}

/* Native Dialog Lightbox for full-resolution UI & SVG diagram inspection */
const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxSvgStage = document.getElementById("lightbox-svg-stage");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

function openImageLightbox(src, alt, captionText) {
  if (!lightbox || !lightboxImg || !lightboxSvgStage || !lightboxCaption) return;
  lightboxSvgStage.hidden = true;
  lightboxSvgStage.replaceChildren();
  lightboxImg.hidden = false;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = captionText;
  lightbox.showModal();
}

function openSvgLightbox(svgEl, captionText) {
  if (!lightbox || !lightboxImg || !lightboxSvgStage || !lightboxCaption || !svgEl) return;
  lightboxImg.hidden = true;
  lightboxImg.removeAttribute("src");
  lightboxSvgStage.hidden = false;
  lightboxSvgStage.replaceChildren(svgEl.cloneNode(true));
  lightboxCaption.textContent = captionText;
  lightbox.showModal();
}

document.querySelectorAll("[data-lightbox-target]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const targetId = trigger.getAttribute("data-lightbox-target");
    const targetEl = targetId ? document.getElementById(targetId) : null;
    const sourceImg =
      targetEl instanceof HTMLImageElement
        ? targetEl
        : (targetEl?.querySelector(".screen-shot.is-active") ?? targetEl?.querySelector("img"));
    if (!sourceImg) return;
    const visualStage = trigger.closest(".visual-stage");
    const captionEl = visualStage?.querySelector(".screen-caption");
    openImageLightbox(sourceImg.src, sourceImg.alt, captionEl?.textContent ?? sourceImg.alt);
  });
});

document.querySelectorAll(".blueprint-frame").forEach((frame) => {
  const visualStage = frame.closest(".visual-stage");
  const captionEl = visualStage?.querySelector(".screen-caption");
  const svgEl = frame.querySelector("svg");

  const triggerDiagramZoom = () => {
    openSvgLightbox(svgEl, captionEl?.textContent ?? svgEl?.getAttribute("aria-label") ?? "");
  };

  frame.addEventListener("click", triggerDiagramZoom);

  if (captionEl && !visualStage?.querySelector(".diagram-zoom-btn")) {
    const row = document.createElement("div");
    row.className = "caption-row";
    captionEl.parentNode?.insertBefore(row, captionEl);
    row.appendChild(captionEl);

    const zoomBtn = document.createElement("button");
    zoomBtn.type = "button";
    zoomBtn.className = "inline-action diagram-zoom-btn";
    zoomBtn.setAttribute("data-i18n", "zoomDiagram");
    zoomBtn.textContent = (translations[currentLang] ?? translations["pt-BR"]).zoomDiagram;
    zoomBtn.addEventListener("click", () => {
      const activeFrame = visualStage?.querySelector(".blueprint-frame:not([hidden])");
      const activeImg =
        visualStage?.querySelector(".screen-frame:not([hidden]) .screen-shot.is-active") ??
        visualStage?.querySelector(".screen-frame:not([hidden]) img");
      if (activeFrame) {
        openSvgLightbox(activeFrame.querySelector("svg"), captionEl.textContent ?? "");
      } else if (activeImg) {
        openImageLightbox(activeImg.src, activeImg.alt, captionEl.textContent ?? activeImg.alt);
      }
    });
    row.appendChild(zoomBtn);
  }
});

lightboxCloseBtn?.addEventListener("click", () => {
  lightbox?.close();
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

/* Bilingual switch (PT / EN) */
function applyLanguage(lang) {
  const dict = translations[lang] ?? translations["pt-BR"];
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && typeof dict[key] === "string") {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  projectShots.forEach((shot) => {
    const key = shot.getAttribute("data-caption-key");
    if (key && typeof dict[key] === "string") {
      shot.alt = dict[key];
    }
  });

  renderLayer(activeLayer);
  syncHubView();
  syncYeleadsView();

  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* Ignore storage restrictions */
  }
}

document.querySelectorAll('input[name="cv-lang"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.checked) {
      applyLanguage(radio.value);
    }
  });
});

try {
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang && translations[savedLang]) {
    const targetRadio = document.querySelector(`input[name="cv-lang"][value="${savedLang}"]`);
    if (targetRadio) {
      targetRadio.checked = true;
      applyLanguage(savedLang);
    } else {
      renderLayer(activeLayer);
    }
  } else {
    renderLayer(activeLayer);
  }
} catch {
  renderLayer(activeLayer);
}

/* Copy email action */
const copyEmailBtn = document.getElementById("copy-email-btn");
let copyResetTimer;

copyEmailBtn?.addEventListener("click", async () => {
  const email = "brenosilvafortunato@gmail.com";
  const dict = translations[currentLang] ?? translations["pt-BR"];

  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = dict.copiedEmail;
    announce(dict.copiedAnnouncement);
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      copyEmailBtn.textContent = (translations[currentLang] ?? translations["pt-BR"]).copyEmail;
    }, 2200);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* Print / Save PDF action */
document.getElementById("print-cv-btn")?.addEventListener("click", () => {
  window.print();
});

/* Experience sticky career timeline scroll-spy */
const timelineLinks = Array.from(document.querySelectorAll(".timeline-link"));
const experienceItems = timelineLinks
  .map((link) => {
    const id = link.dataset.target;
    return id ? document.getElementById(id) : null;
  })
  .filter(Boolean);

function setActiveTimelineLink(activeId) {
  timelineLinks.forEach((link) => {
    const isActive = link.dataset.target === activeId;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if (experienceItems.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target?.id) {
        setActiveTimelineLink(visible[0].target.id);
      }
    },
    {
      rootMargin: "-18% 0px -62% 0px",
      threshold: 0,
    }
  );

  experienceItems.forEach((item) => observer.observe(item));
}

timelineLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (link.dataset.target) {
      setActiveTimelineLink(link.dataset.target);
    }
  });
});
