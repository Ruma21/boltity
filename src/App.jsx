// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Asterisk,
  Bot,
  Check,
  ChevronRight,
  CloudCog,
  Code2,
  Command,
  DatabaseZap,
  Fingerprint,
  Globe,
  Layers,
  Menu,
  MessageCircle,
  Orbit,
  PenTool,
  Search,
  Shield,
  Smartphone,
  Sparkle,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/522219577068?text=Hola%20Boltity%2C%20me%20interesa%20cotizar%20un%20proyecto%20digital.";
const LOGO_URL = "/logo.png";

const themes = {
  azul: {
    name: "Azul premium",
    page: "bg-[#f4f1ea] text-[#132033]",
    ink: "#132033",
    accent: "#7dd3fc",
    accentClass: "bg-sky-200",
    glowClass: "bg-sky-200/45",
    muted: "text-[#132033]/60",
    border: "border-[#132033]/10",
  },
  verde: {
    name: "Verde tech",
    page: "bg-[#f3f0e7] text-[#123026]",
    ink: "#123026",
    accent: "#a7f3d0",
    accentClass: "bg-emerald-200",
    glowClass: "bg-emerald-200/45",
    muted: "text-[#123026]/60",
    border: "border-[#123026]/10",
  },
  vino: {
    name: "Vino elegante",
    page: "bg-[#f5efe8] text-[#32151d]",
    ink: "#32151d",
    accent: "#fecdd3",
    accentClass: "bg-rose-200",
    glowClass: "bg-rose-200/45",
    muted: "text-[#32151d]/60",
    border: "border-[#32151d]/10",
  },
  grafito: {
    name: "Grafito suave",
    page: "bg-[#f4f1ea] text-[#282828]",
    ink: "#282828",
    accent: "#d6c6a8",
    accentClass: "bg-stone-300",
    glowClass: "bg-stone-300/45",
    muted: "text-[#282828]/60",
    border: "border-[#282828]/10",
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const reveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const content = {
  es: {
    langLabel: "EN",
    mobileLangLabel: "English version",
    nav: [
      { label: "Servicios", href: "#servicios" },
      { label: "Sistema", href: "#sistema" },
      { label: "Beneficios", href: "#beneficios" },
      { label: "Contacto", href: "#contacto" },
    ],
    badge: "Estudio digital",
    badgeTwo: "Web · Apps · IA · SEO",
    heroTitle: "Creamos marcas digitales que se ven imposibles de ignorar.",
    heroMini: "Diseño moderno con estrategia real",
    heroText:
      "En Boltity desarrollamos páginas web, apps, automatizaciones con IA, contenido SEO y soluciones cloud para negocios que quieren verse profesionales, operar mejor y crecer en digital.",
    quoteCta: "Cotizar por WhatsApp",
    viewServices: "Ver servicios",
    visualSmall: "Ecosistema digital",
    visualMain: "Web · IA · SEO · Cloud",
    visualSeo: "Contenido digital",
    visualProject: "Proyecto",
    marquee: ["Web", "Apps", "IA", "SEO", "Cloud", "UX/UI", "Automatización", "Contenido"],
    servicesEyebrow: "Servicios",
    servicesTitle: "Minimalista por fuera. Potente por dentro.",
    servicesText:
      "La idea no es hacer una página llena de ruido. Es construir una presencia digital clara, atractiva y funcional, con cada sección pensada para generar confianza y convertir.",
    serviceCta: "Cotizar servicio",
    services: [
      {
        icon: Code2,
        label: "Desarrollo web",
        title: "Páginas web modernas que transmiten confianza y venden mejor.",
        desc: "Diseñamos y desarrollamos sitios web rápidos, claros, responsivos y preparados para SEO, campañas y crecimiento digital.",
      },
      {
        icon: Smartphone,
        label: "Apps móviles",
        title: "Prototipos y apps funcionales para validar ideas digitales.",
        desc: "Creamos experiencias móviles intuitivas para proyectos, negocios y productos que necesitan verse profesionales desde el inicio.",
      },
      {
        icon: Bot,
        label: "IA y automatización",
        title: "Chatbots y flujos inteligentes conectados a tu negocio.",
        desc: "Implementamos asistentes con IA, automatizaciones, formularios, integración con APIs y procesos que ahorran tiempo operativo.",
      },
      {
        icon: Search,
        label: "SEO y contenido",
        title: "Contenido estratégico para que tu marca sea encontrada.",
        desc: "Creamos estructura de blogs, páginas por categoría, contenido optimizado y recursos digitales para atraer tráfico orgánico.",
      },
      {
        icon: CloudCog,
        label: "Soluciones cloud",
        title: "Backend, bases de datos y despliegues listos para crecer.",
        desc: "Construimos infraestructura simple y escalable para productos digitales, paneles internos, APIs y sistemas conectados.",
      },
      {
        icon: PenTool,
        label: "Diseño y gestión",
        title: "Identidad visual, UX y orden para ejecutar sin caos.",
        desc: "Aterrizamos ideas, definimos estructura, priorizamos tareas y acompañamos el proyecto desde concepto hasta publicación.",
      },
    ],
    systemEyebrow: "Sistema digital",
    systemTitle: "No solo hacemos una web bonita. Creamos una base para crecer.",
    systemText:
      "Boltity puede ayudarte desde la primera idea hasta el lanzamiento: estructura de contenido, diseño UX/UI, desarrollo, automatización, SEO, integración con herramientas y mejora continua.",
    systemCards: [
      {
        icon: Fingerprint,
        title: "Identidad clara",
        text: "Una presencia visual coherente para que tu marca se vea seria y memorable.",
      },
      {
        icon: Zap,
        title: "Experiencia rápida",
        text: "Interacciones fluidas, responsive y pensadas para usuarios reales.",
      },
      {
        icon: Shield,
        title: "Estructura confiable",
        text: "Código ordenado, componentes limpios y bases listas para escalar.",
      },
      {
        icon: Globe,
        title: "Crecimiento digital",
        text: "SEO, contenido, formularios, campañas y automatización conectados al negocio.",
      },
    ],
    benefitsEyebrow: "Beneficios",
    benefitsTitle: "Una marca limpia también puede pegar fuerte.",
    benefitsText:
      "Esta propuesta combina una estética premium con una estructura útil para vender servicios digitales: clara, moderna, confiable y fácil de entender desde el celular.",
    benefits: [
      "Diseño moderno y profesional",
      "Sitios responsivos para móvil",
      "Contenido alineado a tu marca",
      "Automatización con IA",
      "Estructura preparada para SEO",
      "Proceso claro de inicio a entrega",
    ],
    contactEyebrow: "Contacto",
    contactTitle: "Hagamos que Boltity se vea imposible de ignorar.",
    contactText:
      "Escríbenos por WhatsApp y cuéntanos qué quieres construir: una página web, una app, un chatbot, automatización, contenido SEO o una solución digital completa.",
    contactCta: "Hablar por WhatsApp",
    footer: "© 2026 Boltity. Desarrollo web, apps, IA, SEO y soluciones digitales.",
    whatsappMobile: "Contactar por WhatsApp",
    themeAria: "Cambiar a",
    logoSub: "Digital",
  },
  en: {
    langLabel: "ES",
    mobileLangLabel: "Versión en español",
    nav: [
      { label: "Services", href: "#servicios" },
      { label: "System", href: "#sistema" },
      { label: "Benefits", href: "#beneficios" },
      { label: "Contact", href: "#contacto" },
    ],
    badge: "Digital studio",
    badgeTwo: "Web · Apps · AI · SEO",
    heroTitle: "We create digital brands that are impossible to ignore.",
    heroMini: "Modern design with real strategy",
    heroText:
      "At Boltity, we build websites, apps, AI automations, SEO content, and cloud solutions for businesses that want to look professional, operate better, and grow digitally.",
    quoteCta: "Quote on WhatsApp",
    viewServices: "View services",
    visualSmall: "Digital ecosystem",
    visualMain: "Web · AI · SEO · Cloud",
    visualSeo: "Digital content",
    visualProject: "Project",
    marquee: ["Web", "Apps", "AI", "SEO", "Cloud", "UX/UI", "Automation", "Content"],
    servicesEyebrow: "Services",
    servicesTitle: "Minimal on the outside. Powerful on the inside.",
    servicesText:
      "The goal is not to fill a page with noise. It is to build a clear, attractive, and functional digital presence, with every section designed to build trust and convert.",
    serviceCta: "Quote service",
    services: [
      {
        icon: Code2,
        label: "Web development",
        title: "Modern websites that build trust and sell better.",
        desc: "We design and develop fast, clear, responsive websites prepared for SEO, campaigns, and digital growth.",
      },
      {
        icon: Smartphone,
        label: "Mobile apps",
        title: "Functional prototypes and apps to validate digital ideas.",
        desc: "We create intuitive mobile experiences for projects, businesses, and products that need to look professional from day one.",
      },
      {
        icon: Bot,
        label: "AI and automation",
        title: "Chatbots and smart workflows connected to your business.",
        desc: "We implement AI assistants, automations, forms, API integrations, and processes that save operational time.",
      },
      {
        icon: Search,
        label: "SEO and content",
        title: "Strategic content so your brand can be found.",
        desc: "We create blog structures, category pages, optimized content, and digital resources to attract organic traffic.",
      },
      {
        icon: CloudCog,
        label: "Cloud solutions",
        title: "Backend, databases, and deployments ready to grow.",
        desc: "We build simple and scalable infrastructure for digital products, internal dashboards, APIs, and connected systems.",
      },
      {
        icon: PenTool,
        label: "Design and management",
        title: "Visual identity, UX, and order to execute without chaos.",
        desc: "We shape ideas, define structure, prioritize tasks, and support the project from concept to launch.",
      },
    ],
    systemEyebrow: "Digital system",
    systemTitle: "We do not just make a pretty website. We create a foundation for growth.",
    systemText:
      "Boltity can help you from the first idea to launch: content structure, UX/UI design, development, automation, SEO, tool integrations, and continuous improvement.",
    systemCards: [
      {
        icon: Fingerprint,
        title: "Clear identity",
        text: "A coherent visual presence so your brand looks serious and memorable.",
      },
      {
        icon: Zap,
        title: "Fast experience",
        text: "Fluid, responsive interactions designed for real users.",
      },
      {
        icon: Shield,
        title: "Reliable structure",
        text: "Clean code, organized components, and foundations ready to scale.",
      },
      {
        icon: Globe,
        title: "Digital growth",
        text: "SEO, content, forms, campaigns, and automation connected to the business.",
      },
    ],
    benefitsEyebrow: "Benefits",
    benefitsTitle: "A clean brand can still hit hard.",
    benefitsText:
      "This proposal combines a premium aesthetic with a useful structure for selling digital services: clear, modern, reliable, and easy to understand from mobile.",
    benefits: [
      "Modern and professional design",
      "Responsive websites for mobile",
      "Content aligned with your brand",
      "AI-powered automation",
      "SEO-ready structure",
      "Clear process from start to delivery",
    ],
    contactEyebrow: "Contact",
    contactTitle: "Let’s make Boltity impossible to ignore.",
    contactText:
      "Message us on WhatsApp and tell us what you want to build: a website, an app, a chatbot, automation, SEO content, or a complete digital solution.",
    contactCta: "Message on WhatsApp",
    footer: "© 2026 Boltity. Web development, apps, AI, SEO, and digital solutions.",
    whatsappMobile: "Contact on WhatsApp",
    themeAria: "Switch to",
    logoSub: "Digital",
  },
};

function CTAButton({ children, className = "", theme, variant = "dark" }) {
  const base =
    "group inline-flex h-14 sm:h-16 items-center justify-center gap-3 rounded-full px-6 sm:px-8 text-sm sm:text-base font-black transition duration-300 focus:outline-none focus:ring-4 focus:ring-white/40";

  const styles = {
    dark: "text-white shadow-2xl shadow-black/20 hover:-translate-y-1",
    light: `border ${theme.border} bg-white/75 backdrop-blur-xl hover:-translate-y-1 hover:bg-white`,
    accent: `${theme.accentClass} shadow-xl shadow-black/5 hover:-translate-y-1 hover:bg-white`,
  };

  const inlineStyle = variant === "dark" ? { backgroundColor: theme.ink } : undefined;

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${styles[variant]} ${className}`}
      style={inlineStyle}
    >
      {children}
      <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
    </a>
  );
}

function Logo({ theme, text, dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full ring-1 ring-black/10"
        style={{ backgroundColor: dark ? "#ffffff" : theme.ink }}
      >
        <img
          src={LOGO_URL}
          alt="Logo de Boltity"
          className="relative z-10 h-8 w-8 object-contain"
        />
      </div>
      <div className="leading-none">
        <p className={`text-lg font-black tracking-[-0.04em] ${dark ? "text-white" : ""}`}>Boltity</p>
        <p className={`mt-1 text-[10px] font-bold uppercase tracking-[0.28em] ${dark ? "text-white/45" : "text-black/40"}`}>
          {text.logoSub}
        </p>
      </div>
    </div>
  );
}

function AbstractVisual({ theme, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto min-h-[430px] w-full max-w-[520px] overflow-hidden rounded-[1.8rem] p-4 text-white shadow-2xl shadow-black/20 ring-1 ring-black/10 sm:min-h-[500px] sm:rounded-[2rem] sm:p-5 lg:min-h-[540px] lg:max-w-none"
      style={{ backgroundColor: theme.ink }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(255,255,255,.22),transparent_32%),radial-gradient(circle_at_90%_70%,rgba(255,255,255,.18),transparent_24%),linear-gradient(135deg,rgba(255,255,255,.12),transparent_40%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:32px_32px] opacity-50" />

      <motion.div
        className="absolute left-1/2 top-[48%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 sm:h-72 sm:w-72"
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        <div className={`absolute -top-3 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full ${theme.accentClass} text-black`}>
          <Sparkle className="h-4 w-4" />
        </div>
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-[48%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 sm:h-96 sm:w-96"
        animate={{ rotate: -360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.12 }}
        className="absolute left-1/2 top-[47%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-[1.5rem] border border-white/10 bg-white/[0.08] p-3 backdrop-blur-xl sm:w-[80%] sm:rounded-[1.7rem] sm:p-4"
      >
        <div className="rounded-[1.2rem] bg-[#f4f1ea] p-3 text-[#101010] sm:p-4">
          <div className="mb-4 flex items-center justify-between sm:mb-5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3" style={{ backgroundColor: theme.ink }} />
              <span className="h-2.5 w-2.5 rounded-full bg-black/20 sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/20 sm:h-3 sm:w-3" />
            </div>
            <div className="rounded-full px-3 py-1 text-[10px] font-bold text-white sm:text-xs" style={{ backgroundColor: theme.ink }}>
              BOLTITY OS
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-3xl p-4 text-white" style={{ backgroundColor: theme.ink }}>
              <div className="mb-10 flex items-center justify-between sm:mb-12">
                <Command className="h-5 w-5" style={{ color: theme.accent }} />
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] sm:text-xs">UX + IA</span>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-24 rounded-full bg-white sm:w-28" />
                <div className="h-2 w-32 rounded-full bg-white/25 sm:w-40" />
                <div className="h-2 w-28 rounded-full bg-white/25 sm:w-32" />
              </div>
            </div>

            <div className="space-y-3">
              <div className={`rounded-3xl ${theme.accentClass} p-4`}>
                <DatabaseZap className="mb-4 h-6 w-6 sm:mb-5" />
                <p className="text-2xl font-black tracking-[-0.05em]">SEO</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-black/50 sm:text-xs">{text.visualSeo}</p>
              </div>
              <div className="rounded-3xl border border-black/10 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-black/50 sm:text-xs">{text.visualProject}</p>
                  <Globe className="h-4 w-4" />
                </div>
                <div className="h-2 rounded-full bg-black/10">
                  <motion.div
                    className="h-2 rounded-full"
                    style={{ backgroundColor: theme.ink }}
                    animate={{ width: ["28%", "86%", "54%", "92%"] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/50 sm:text-xs">{text.visualSmall}</p>
          <p className="mt-1 text-base font-black sm:text-lg">{text.visualMain}</p>
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full bg-white text-black sm:h-12 sm:w-12">
          <MessageCircle className="h-5 w-5" />
        </a>
      </motion.div>
    </motion.div>
  );
}

function ServiceCard({ item, index, theme, ctaText }) {
  const Icon = item.icon;

  return (
    <motion.article
      variants={fadeIn}
      whileHover={{ y: -8, scale: 1.008 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-[1.7rem] border border-black/10 bg-white p-5 shadow-sm transition duration-300 hover:shadow-2xl hover:shadow-black/10 sm:rounded-[2rem] sm:p-6"
    >
      <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full ${theme.glowClass} opacity-0 blur-2xl transition duration-300 group-hover:opacity-100`} />
      <div className="relative">
        <div className="mb-8 flex items-center justify-between sm:mb-10">
          <div className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ backgroundColor: theme.ink }}>
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-sm text-black/35">0{index + 1}</span>
        </div>
        <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-black/45">{item.label}</p>
        <h3 className="text-xl font-black leading-tight tracking-[-0.04em] sm:text-2xl">{item.title}</h3>
        <p className="mt-5 leading-7 text-black/55">{item.desc}</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-black">
          {ctaText} <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      </div>
    </motion.article>
  );
}

function Marquee({ theme, items }) {
  return (
    <div className="overflow-hidden border-y py-4 text-white sm:py-5" style={{ backgroundColor: theme.ink, borderColor: `${theme.ink}20` }}>
      <motion.div className="flex w-max gap-8" animate={{ x: [0, -620] }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>
        {[...items, ...items, ...items].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="text-base font-black uppercase tracking-[0.18em] text-white/80 sm:text-lg">{item}</span>
            <Asterisk className="h-5 w-5 text-white/70" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function StrategicStrip({ theme, language }) {
  const copy = {
    es: {
      eyebrow: "Por qué elegir Boltity",
      title: "Pensamos tu presencia digital como un sistema, no como una página aislada.",
      text: "Cada proyecto se construye con intención: diseño que genera confianza, contenido que explica lo que vendes, tecnología que funciona y CTAs que llevan al siguiente paso.",
      cards: [
        { number: "01", title: "Claridad", text: "Tu cliente entiende rápido qué haces y por qué confiar en ti." },
        { number: "02", title: "Conversión", text: "Botones, mensajes y estructura pensados para generar contacto real." },
        { number: "03", title: "Escala", text: "Una base lista para crecer con blogs, automatizaciones, apps o nuevas secciones." },
      ],
    },
    en: {
      eyebrow: "Why choose Boltity",
      title: "We think of your digital presence as a system, not just a standalone website.",
      text: "Every project is built with intention: design that builds trust, content that explains what you sell, technology that works, and CTAs that move people to the next step.",
      cards: [
        { number: "01", title: "Clarity", text: "Your customer quickly understands what you do and why they should trust you." },
        { number: "02", title: "Conversion", text: "Buttons, messages, and structure designed to generate real contact." },
        { number: "03", title: "Scale", text: "A foundation ready to grow with blogs, automations, apps, or new sections." },
      ],
    },
  }[language];

  return (
    <section className="px-3 pb-10 pt-16 sm:px-6 sm:pb-12 sm:pt-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="overflow-hidden rounded-[2rem] border border-black/10 bg-white/65 p-5 backdrop-blur-xl sm:rounded-[2.5rem] sm:p-8 lg:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-black/40">{copy.eyebrow}</p>
              <h2 className="max-w-3xl text-4xl font-black leading-[0.96] tracking-[-0.065em] sm:text-6xl">
                {copy.title}
              </h2>
            </div>
            <p className={`text-lg leading-8 sm:text-xl sm:leading-9 ${theme.muted}`}>{copy.text}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {copy.cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.6rem] border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-black/35">{card.number}</span>
                  <div className={`grid h-10 w-10 place-items-center rounded-full ${theme.accentClass}`}>
                    <Check className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="text-2xl font-black tracking-[-0.04em]">{card.title}</h3>
                <p className="mt-3 leading-7 text-black/55">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustFooter({ theme, language }) {
  const hours = [
    ["Lunes", "8:30 a.m. – 9:00 p.m."],
    ["Martes", "8:30 a.m. – 9:00 p.m."],
    ["Miércoles", "8:30 a.m. – 9:00 p.m."],
    ["Jueves", "8:30 a.m. – 9:00 p.m."],
    ["Viernes", "8:30 a.m. – 9:00 p.m."],
    ["Sábado", "10:00 a.m. – 9:00 p.m."],
    ["Domingo", "10:00 a.m. – 8:00 p.m."],
  ];

  const hoursEn = [
    ["Monday", "8:30 a.m. – 9:00 p.m."],
    ["Tuesday", "8:30 a.m. – 9:00 p.m."],
    ["Wednesday", "8:30 a.m. – 9:00 p.m."],
    ["Thursday", "8:30 a.m. – 9:00 p.m."],
    ["Friday", "8:30 a.m. – 9:00 p.m."],
    ["Saturday", "10:00 a.m. – 9:00 p.m."],
    ["Sunday", "10:00 a.m. – 8:00 p.m."],
  ];

  const copy = {
    es: {
      eyebrow: "Confianza y contacto",
      title: "Un equipo real, con atención directa y ubicación verificable.",
      text: "Agenda una llamada, escríbenos por WhatsApp o revisa nuestro perfil de Google. Queremos que sepas con quién estás trabajando desde el primer contacto.",
      schedule: "Horarios de atención",
      location: "Ubicación",
      address: "Av. la Antigua Cementera 23, Zona Cementos Atoyac, 72023 Heroica Puebla de Zaragoza, Pue.",
      maps: "Abrir en Google Maps",
      reviews: "Ver reseñas en Google",
      whatsapp: "Escribir por WhatsApp",
      badgeOne: "Atención directa",
      badgeTwo: "Puebla, México",
      badgeThree: "Perfil en Google",
      currentHours: hours,
    },
    en: {
      eyebrow: "Trust and contact",
      title: "A real team, with direct support and a verifiable location.",
      text: "Schedule a call, message us on WhatsApp, or check our Google profile. We want you to know who you are working with from the first contact.",
      schedule: "Business hours",
      location: "Location",
      address: "Av. la Antigua Cementera 23, Zona Cementos Atoyac, 72023 Heroica Puebla de Zaragoza, Puebla, Mexico.",
      maps: "Open in Google Maps",
      reviews: "View Google reviews",
      whatsapp: "Message on WhatsApp",
      badgeOne: "Direct support",
      badgeTwo: "Puebla, Mexico",
      badgeThree: "Google profile",
      currentHours: hoursEn,
    },
  }[language];

  return (
    <section className="px-3 pb-6 pt-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-black/10 bg-white/65 p-5 backdrop-blur-xl sm:rounded-[2.5rem] sm:p-8 lg:p-10">
        <div className="mb-10 grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-black/40">{copy.eyebrow}</p>
            <h2 className="max-w-3xl text-4xl font-black leading-[0.96] tracking-[-0.065em] sm:text-5xl">
              {copy.title}
            </h2>
          </div>
          <div>
            <p className={`text-lg leading-8 ${theme.muted}`}>{copy.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[copy.badgeOne, copy.badgeTwo, copy.badgeThree].map((badge) => (
                <span key={badge} className={`rounded-full ${theme.accentClass} px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-black/65`}>
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
          <div className="rounded-[1.7rem] border border-black/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-black tracking-[-0.04em]">{copy.schedule}</h3>
              <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${theme.accentClass}`}>
                <Check className="h-5 w-5" />
              </div>
            </div>
            <div className="space-y-3">
              {copy.currentHours.map(([day, time]) => (
                <div key={day} className="flex items-center justify-between gap-4 border-b border-black/10 pb-3 last:border-b-0 last:pb-0">
                  <span className="font-black text-black/70">{day}</span>
                  <span className="text-right text-sm font-bold text-black/50 sm:text-base">{time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-[.95fr_1.05fr]">
            <div className="rounded-[1.7rem] border border-black/10 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-2xl font-black tracking-[-0.04em]">{copy.location}</h3>
              <p className="mt-4 leading-7 text-black/55">{copy.address}</p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="https://maps.app.goo.gl/xpPnw1Z5hx8ijqn87"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black text-white transition hover:-translate-y-1"
                  style={{ backgroundColor: theme.ink }}
                >
                  {copy.maps} <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://g.page/r/CXgAZpxZZ77YEAI/review"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-black transition hover:-translate-y-1"
                >
                  {copy.reviews} <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-black transition hover:-translate-y-1"
                >
                  {copy.whatsapp} <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="min-h-[300px] overflow-hidden rounded-[1.7rem] border border-black/10 bg-white shadow-sm">
              <iframe
                title="Boltity location map"
                src="https://www.google.com/maps?q=Av.%20la%20Antigua%20Cementera%2023%2C%20Zona%20Cementos%20Atoyac%2C%2072023%20Heroica%20Puebla%20de%20Zaragoza%2C%20Pue.&output=embed"
                className="h-full min-h-[300px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BoltityHomepage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("es");
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const theme = themes.azul;
  const text = content[language];

  function toggleLanguage() {
    setLanguage((currentLanguage) => (currentLanguage === "es" ? "en" : "es"));
  }

  useEffect(() => {
    document.title = "Boltity";
    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className={`min-h-screen overflow-x-hidden ${theme.page} selection:bg-white selection:text-black`}>
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left" style={{ scaleX, backgroundColor: theme.ink }} />

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 hidden h-14 w-14 place-items-center rounded-full text-white shadow-2xl shadow-black/25 transition hover:-translate-y-1 sm:grid"
        style={{ backgroundColor: theme.ink }}
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      <header className="fixed left-0 right-0 top-3 z-40 px-3 sm:top-4 sm:px-6 lg:px-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/10 bg-[#f4f1ea]/82 px-4 py-3 shadow-xl shadow-black/5 backdrop-blur-2xl">
          <Logo theme={theme} text={text} />

          <div className="hidden items-center gap-8 lg:flex">
            {text.nav.map((item) => (
              <a key={item.label} href={item.href} className="text-sm font-bold text-black/55 transition hover:text-black">
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white text-black transition hover:bg-white/70">
              <MessageCircle className="h-4 w-4" />
            </a>
            <button
              onClick={toggleLanguage}
              className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm font-black text-black transition hover:bg-white/70"
              aria-label="Cambiar idioma"
            >
              {text.langLabel}
            </button>
            <CTAButton theme={theme} className="h-11 px-6 text-sm" variant="dark">
              {text.quoteCta}
            </CTAButton>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white lg:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-black/10 bg-[#f4f1ea] p-3 shadow-xl shadow-black/10 lg:hidden"
          >
            {text.nav.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-2xl px-4 py-3 font-bold text-black/65 hover:bg-black/5">
                {item.label}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-2xl px-4 py-4 font-black text-white" style={{ backgroundColor: theme.ink }}>
              {text.whatsappMobile} <MessageCircle className="h-4 w-4" />
            </a>
            <button onClick={toggleLanguage} className="mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-4 font-black text-black">
              {text.mobileLangLabel}
            </button>
          </motion.div>
        )}
      </header>

      <section className="relative overflow-hidden px-3 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-28 lg:pt-36">
        <div className={`absolute left-1/2 top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full ${theme.glowClass} blur-3xl sm:h-[520px] sm:w-[520px]`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,0,0,.055),transparent_22%),linear-gradient(90deg,rgba(0,0,0,.04)_1px,transparent_1px),linear-gradient(rgba(0,0,0,.04)_1px,transparent_1px)] bg-[size:auto,72px_72px,72px_72px] opacity-60" />

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center xl:gap-16">
          <motion.div variants={reveal} initial="hidden" animate="visible" className="max-w-3xl lg:max-w-none">
            <motion.div variants={fadeIn} className="mb-6 flex flex-wrap items-center gap-3 sm:mb-7">
              <span className="rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white sm:text-xs" style={{ backgroundColor: theme.ink }}>
                {text.badge}
              </span>
              <span className="rounded-full border border-black/10 bg-white/60 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-black/50 backdrop-blur-xl sm:text-xs">
                {text.badgeTwo}
              </span>
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-[clamp(3.15rem,10vw,8.8rem)] font-black leading-[0.84] tracking-[-0.085em]">
              {text.heroTitle}
            </motion.h1>

            <motion.div variants={fadeIn} className="mt-8 grid gap-5 lg:grid-cols-[.8fr_1fr] lg:items-start">
              <div className="flex max-w-sm items-center gap-3 rounded-full border border-black/10 bg-white/65 p-2 pr-5 backdrop-blur-xl">
                <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${theme.accentClass} sm:h-12 sm:w-12`}>
                  <WandSparkles className="h-5 w-5" />
                </div>
                <p className="text-sm font-black leading-tight">{text.heroMini}</p>
              </div>

              <p className={`max-w-2xl text-base leading-8 sm:text-lg lg:text-xl lg:leading-9 ${theme.muted}`}>{text.heroText}</p>
            </motion.div>

            <motion.div variants={fadeIn} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <CTAButton theme={theme} variant="dark">
                {text.quoteCta}
              </CTAButton>
              <a href="#servicios" className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-black/10 bg-white/75 px-6 text-sm font-black backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white sm:h-16 sm:px-8 sm:text-base">
                {text.viewServices}
                <Orbit className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          <AbstractVisual theme={theme} text={text} />
        </div>
      </section>

      <Marquee theme={theme} items={text.marquee} />

      <StrategicStrip theme={theme} language={language} />

      <section id="servicios" className="scroll-mt-28 px-3 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-10 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-12 grid gap-7 lg:grid-cols-[.9fr_1fr] lg:items-end">
            <motion.div variants={fadeIn}>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-black/40">{text.servicesEyebrow}</p>
              <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.065em] sm:text-6xl lg:text-7xl">{text.servicesTitle}</h2>
            </motion.div>
            <motion.p variants={fadeIn} className={`max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9 ${theme.muted}`}>
              {text.servicesText}
            </motion.p>
          </motion.div>

          <motion.div variants={reveal} initial="visible" animate="visible" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {text.services.map((item, index) => (
              <ServiceCard key={item.label} item={item} index={index} theme={theme} ctaText={text.serviceCta} />
            ))}
          </motion.div>
        </div>
      </section>

      <section id="sistema" className="scroll-mt-28 px-3 py-20 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] p-5 text-white sm:rounded-[2.5rem] sm:p-10 lg:p-14" style={{ backgroundColor: theme.ink }}>
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-12">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white/65">
                <Layers className="h-4 w-4" style={{ color: theme.accent }} />
                {text.systemEyebrow}
              </div>
              <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.065em] sm:text-6xl lg:text-7xl">{text.systemTitle}</h2>
              <p className="mt-7 text-base leading-8 text-white/58 sm:text-lg">{text.systemText}</p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {text.systemCards.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl sm:rounded-[2rem] sm:p-6">
                    <div className="mb-8 grid h-12 w-12 place-items-center rounded-full bg-white text-black sm:mb-10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-black tracking-[-0.04em] sm:text-2xl">{item.title}</h3>
                    <p className="mt-3 leading-7 text-white/55">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="beneficios" className="scroll-mt-28 px-3 py-20 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.9fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-28">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-black/40">{text.benefitsEyebrow}</p>
            <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.065em] sm:text-6xl lg:text-7xl">{text.benefitsTitle}</h2>
            <p className={`mt-7 max-w-xl text-lg leading-8 sm:text-xl sm:leading-9 ${theme.muted}`}>{text.benefitsText}</p>
          </motion.div>

          <div className="space-y-4">
            {text.benefits.map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group flex items-center justify-between gap-4 rounded-[1.4rem] border border-black/10 bg-white/70 p-4 backdrop-blur-xl transition hover:bg-white hover:shadow-xl hover:shadow-black/5 sm:rounded-[1.6rem] sm:p-5">
                <div className="flex items-center gap-4">
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${theme.accentClass} text-black`}>
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-black tracking-[-0.04em] sm:text-xl">{item}</p>
                </div>
                <ArrowUpRight className="hidden h-5 w-5 text-black/25 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-black sm:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="scroll-mt-28 px-3 pb-8 pt-20 sm:px-6 sm:pt-24 lg:px-10">
        <div className={`mx-auto max-w-7xl overflow-hidden rounded-[2rem] ${theme.accentClass} p-6 sm:rounded-[2.5rem] sm:p-12 lg:p-16`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_.65fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-black uppercase tracking-[0.3em] text-black/45">{text.contactEyebrow}</p>
              <h2 className="max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.075em] sm:text-7xl lg:text-8xl">{text.contactTitle}</h2>
            </div>
            <div>
              <p className="mb-8 text-lg leading-8 text-black/60 sm:text-xl sm:leading-9">{text.contactText}</p>
              <CTAButton theme={theme} variant="dark" className="w-full sm:w-auto">
                {text.contactCta}
              </CTAButton>
            </div>
          </div>
        </div>

        <TrustFooter theme={theme} language={language} />

        <footer className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-5 rounded-[1.6rem] border border-black/10 bg-white/50 p-5 backdrop-blur-xl md:flex-row md:items-center">
          <Logo theme={theme} text={text} />
          <p className="text-sm font-medium text-black/45">{text.footer}</p>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-black/45">
            <a href="#servicios" className="hover:text-black">
              {text.nav[0].label}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-black">
              WhatsApp
            </a>
            <a href="#contacto" className="hover:text-black">
              {text.nav[3].label}
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
