import {
  BarChart3,
  Bot,
  BrainCircuit,
  Briefcase,
  CalendarCheck,
  Database,
  Handshake,
  Layers3,
  Megaphone,
  MessageCircle,
  Plug,
  Radar,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Automações", href: "#automacoes" },
  { label: "Contato", href: "#contato" },
] as const;

export const heroBadges = [
  "Gestão de Marketing",
  "Inteligência Artificial",
  "Análise de Mercado",
  "Análise de Dados",
  "Vendas",
  "Automações WhatsApp",
  "SaaS",
  "Operações Digitais",
] as const;

export const expertiseItems = [
  {
    icon: Megaphone,
    title: "Gestão de Marketing",
    description:
      "Estratégia, posicionamento e execução orientados por dados para criar demanda com clareza.",
  },
  {
    icon: BrainCircuit,
    title: "IA aplicada a negócios",
    description:
      "Modelos, prompts e fluxos conectados a processos reais, não a demonstrações superficiais.",
  },
  {
    icon: Radar,
    title: "Análise de Mercado",
    description:
      "Leitura de potencial, concorrência e oportunidades para decisões comerciais mais precisas.",
  },
  {
    icon: Database,
    title: "Análise de Dados",
    description:
      "Indicadores, dashboards e inteligência operacional para transformar ruído em direção.",
  },
  {
    icon: Handshake,
    title: "Vendas e processos comerciais",
    description:
      "Cadências, scripts, follow-up e pipelines desenhados para aumentar previsibilidade.",
  },
  {
    icon: MessageCircle,
    title: "Automações via WhatsApp",
    description:
      "Atendimento, reativação e rotinas comerciais com respostas rápidas e contexto inteligente.",
  },
  {
    icon: Layers3,
    title: "Desenvolvimento de SaaS",
    description:
      "Produtos digitais com interface, lógica de negócio e visão de crescimento desde a origem.",
  },
  {
    icon: Workflow,
    title: "Sistemas operacionais digitais",
    description:
      "Processos internos convertidos em sistemas para padronizar execução e ganhar escala.",
  },
] as const;

export const projects = [
  {
    name: "GrowthOS",
    subtitle: "Sistema de crescimento previsível",
    description:
      "Plataforma criada para estruturar operações de crescimento com previsibilidade, prospecção, análise de potencial, geração de scripts com IA e visão estratégica de performance.",
    image: "/images/growthos-showcase.png",
    accent: "emerald",
    tags: ["SaaS", "IA", "Growth", "Dados", "Operações"],
  },
  {
    name: "HS / EHS Platform",
    subtitle: "Inteligência operacional para segurança",
    description:
      "Solução voltada para gestão de segurança, inspeções, checklists, relatórios, conformidade e controle operacional em ambientes de alta responsabilidade.",
    image: "/images/ehs-showcase.png",
    accent: "orange",
    tags: ["Operações", "Relatórios", "Conformidade", "Dados"],
  },
  {
    name: "SalonPilot",
    subtitle: "SaaS para recorrência e agenda inteligente",
    description:
      "SaaS para salões e clínicas que precisam aumentar recorrência, reduzir agenda vazia, automatizar comunicação via WhatsApp e ganhar previsibilidade de faturamento.",
    image: "/images/salonpilot-showcase.png",
    accent: "violet",
    tags: ["SaaS", "WhatsApp", "Automação", "Vendas", "Dados"],
  },
] as const;

export const experienceItems = [
  {
    icon: Briefcase,
    title: "Fundador da GrowthOS",
    description:
      "Construção de uma plataforma voltada a previsibilidade comercial, inteligência de prospecção e execução de crescimento.",
  },
  {
    icon: Bot,
    title: "Criador da Silent Pilot",
    description:
      "Desenvolvimento de operações e automações conectando IA, atendimento, follow-up e processos comerciais.",
  },
  {
    icon: ShieldCheck,
    title: "Desenvolvimento do HS / EHS Platform",
    description:
      "Produto digital orientado a segurança, gestão de checklists, relatórios e visibilidade operacional.",
  },
  {
    icon: TrendingUp,
    title: "Crescimento, dados e execução",
    description:
      "Experiência em projetos conectados a operações de tecnologia, segurança, automação, crescimento e performance comercial.",
  },
] as const;

export const automationItems = [
  {
    icon: MessageCircle,
    title: "Mensagens automáticas com IA",
    description:
      "Respostas contextualizadas para atendimento, triagem e continuidade de conversas.",
  },
  {
    icon: CalendarCheck,
    title: "Follow-up comercial",
    description:
      "Cadências inteligentes para reduzir perda de oportunidade e manter o pipeline vivo.",
  },
  {
    icon: Sparkles,
    title: "Recuperação de clientes",
    description:
      "Fluxos de reativação com abordagem personalizada, timing e segmentação.",
  },
  {
    icon: Plug,
    title: "Integração operacional",
    description:
      "Conexão entre WhatsApp, dados, CRM, agenda e processos internos para ganhar escala.",
  },
  {
    icon: BarChart3,
    title: "Eficiência mensurável",
    description:
      "Rotinas automatizadas com indicadores para acompanhar resposta, conversão e produtividade.",
  },
] as const;
