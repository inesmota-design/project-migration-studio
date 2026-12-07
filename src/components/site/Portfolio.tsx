import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import { useSiteLanguage } from "@/lib/site-language";
import { quoteServiceForGroup } from "@/lib/quote-form";
import { splitTestimonialQuote, testimonials } from "@/lib/testimonials";
import { serviceDetails } from "./service-details";
import { CountUp, ScrollRevealText } from "./AboutAnimations";

const PortfolioPdfViewer = lazy(() => import("./PortfolioPdfViewer"));
const SOCIAL_MEDIA_PDF = "/assets/portfolio-social-media-ines-mota.pdf";

type Category = "identity" | "social" | "posters" | "merch" | "art";
export const categoryLabels: Record<Category | "all", { pt: string; en: string }> = {
  all: { pt: "Todos", en: "All" },
  identity: { pt: "Identidade Visual", en: "Visual Identity" },
  social: { pt: "Social Media", en: "Social Media" },
  posters: { pt: "Cartazes", en: "Posters" },
  merch: { pt: "Merchandising", en: "Merchandising" },
  art: { pt: "Ilustração & Desenho", en: "Illustration & Drawing" },
};

const BEHANCE = "https://www.behance.net/inesmotadesign";
/** Resized WebP copy of a site image, e.g. /a/b.jpg -> /a/b-808.webp */
const variant = (src: string, w: number) => src.replace(/\.(jpe?g|png|webp)$/, `-${w}.webp`);

type Project = { pt: string; en: string; href: string; image: string; category: Category; pdf?: boolean };
export const projects: Project[] = [
  {
    pt: "Portfólio Social Media",
    en: "Social Media Portfolio",
    href: SOCIAL_MEDIA_PDF,
    image: "/assets/projects/social-media.webp",
    category: "social",
    pdf: true,
  },
  {
    pt: "Marina Póvoa de Varzim",
    en: "Marina Póvoa de Varzim",
    href: "https://www.behance.net/gallery/151991081/Identidade-Visual",
    image: "/assets/projects/marina.jpg",
    category: "identity",
  },
  {
    pt: "Merchandising",
    en: "Merchandising",
    href: "https://www.behance.net/gallery/181366963/Sweats-de-Curso",
    image: "/assets/projects/merchandising.webp",
    category: "merch",
  },
  {
    pt: "Sierra Cantabria",
    en: "Sierra Cantabria",
    href: "https://www.behance.net/gallery/203998583/Identidade-Visual-Vinho",
    image: "/assets/projects/sierra-cantabria.jpg",
    category: "identity",
  },
  {
    pt: "My Generation",
    en: "My Generation",
    href: "https://www.behance.net/gallery/151300417/Cartaz",
    image: "/assets/projects/my-generation.jpg",
    category: "posters",
  },
  {
    pt: "Poster Design",
    en: "Poster Design",
    href: "https://www.behance.net/gallery/152093875/Cartazes-Jazz",
    image: "/assets/projects/poster-design-jazz.webp",
    category: "posters",
  },
  {
    pt: "Poster Design",
    en: "Poster Design",
    href: "https://www.behance.net/gallery/243223967/Event-Visual-Identity",
    image: "/assets/projects/poster-design-event.webp",
    category: "posters",
  },
  {
    pt: "Ilustração",
    en: "Illustration",
    href: "https://www.behance.net/gallery/159899197/Polina-Bright-Inspiration",
    image: "/assets/projects/ilustracao.webp",
    category: "art",
  },
  {
    pt: "Desenho",
    en: "Drawing",
    href: "https://www.behance.net/gallery/159898257/Retrato-em-grafite-A5",
    image: "/assets/projects/desenho.webp",
    category: "art",
  },
];

export const serviceGroups = [
  {
    number: "01",
    title: "Design Gráfico",
    items: [
      "Identidade Visual",
      "Cartazes Publicitários",
      "Merchandising",
      "Packaging",
      "Design Editorial",
    ],
  },
  {
    number: "02",
    title: "Social Media",
    items: [
      "Captação e Edição de Imagem e Vídeo",
      "Planos Estratégicos",
      "Gestão de Redes",
      "Design de Posts",
    ],
  },
  {
    number: "03",
    title: "Artes Gráficas",
    items: ["Desenho", "Ilustração", "Cerâmica"],
  },
];

const brandLinks: Record<string, string> = {
  Solverde:
    "https://www.solverde.pt/",
  "Portal da Queixa": "https://portaldaqueixa.com/",
  Ogol: "https://www.ogol.com.br/",
  "Racing Post": "https://www.racingpost.com/online-casino/",
  "Mundo Bola":
    "https://jornaldofla.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaeoZ-zKLyhyF57U_pd1wiiYKKIsGnSpyRFgyIEHtXQI097wC2cBNOVe7Gf6Tg_aem_XZcqzkh-pWix4nZeV0p3Gg",
  Aposta10: "https://aposta10.com/",
  Ekonomista: "https://www.e-konomista.pt/",
  ReclameAqui: "https://www.reclameaqui.com.br/",
  "NextGen Mobility": "https://nextgenmobility.pt/",
  Bertha: "https://berthaproject.eu/",
  Vstyle: "https://www.instagram.com/vstyle_cabeleireiros/",
  "Incontro Bistrot": "https://www.instagram.com/incontro.bistrot/",
  "Cacau Wine Terrace": "https://www.instagram.com/cacauwineterrace/",
  "Aleia Treino Canino": "https://www.instagram.com/aleia_treinocanino/",
};

const exhibitions = [
  {
    image: "/assets/exposicoes/marina-povoa-varzim.jpg",
    title: { pt: "Identidade Visual — Marina Póvoa de Varzim", en: "Visual Identity — Marina Póvoa de Varzim" },
    venue: { pt: "Galeria P.Artes no Marquês, Porto", en: "P.Artes Gallery in Marquês, Porto" },
    year: "2023",
    description: {
      pt: "Identidade visual para a Marina da Póvoa de Varzim, inspirada nas ondas do mar e na vida náutica do povo poveiro, acompanhada de um projeto de merchandising e sinalética.",
      en: "Visual identity for the Póvoa de Varzim Marina, inspired by the sea waves and the nautical life of the local people, accompanied by a merchandising and wayfinding project.",
    },
  },
  {
    image: "/assets/exposicoes/my-generation.jpg",
    title: { pt: "Cartaz My Generation", en: "My Generation Poster" },
    venue: {
      pt: "Auditório Municipal de Vila do Conde — Curtas Vila do Conde",
      en: "Vila do Conde Municipal Auditorium — Curtas Vila do Conde",
    },
    year: "2022",
    description: {
      pt: "Cartaz criado para a exposição My Generation do Curtas Vila do Conde — Festival Internacional de Cinema, construído a partir de uma pegada tipográfica.",
      en: "Poster created for the My Generation exhibition at Curtas Vila do Conde — International Film Festival, built from a typographic footprint.",
    },
  },
];

const career = [
  {
    period: { pt: "Desde 2024", en: "Since 2024" },
    company: "Clever Advertising",
    role: {
      pt: "Designer Gráfica & Social Media Manager",
      en: "Graphic Designer & Social Media Manager",
    },
    description: {
      pt: "Responsável pelo web design de diferentes sites e plataformas e pela comunicação nas redes sociais de várias marcas.",
      en: "Responsible for the web design of different websites and platforms and for social media communication for several brands.",
    },
    names: [
      "Solverde",
      "Portal da Queixa",
      "Ogol",
      "Racing Post",
      "Mundo Bola",
      "Aposta10",
      "Ekonomista",
      "ReclameAqui",
    ],
  },
  {
    period: { pt: "2023", en: "2023" },
    company: "FI Group Portugal",
    role: { pt: "Designer Gráfica", en: "Graphic Designer" },
    description: {
      pt: "Membro da equipa de Marketing, onde fui responsável pela comunicação interna e externa da empresa, com destaque na criação de identidades visuais para projetos europeus.",
      en: "Member of the Marketing team, where I was responsible for the company's internal and external communication, with a focus on creating visual identities for European projects.",
    },
    names: ["NextGen Mobility", "Bertha", "SmartCryolab", "Revive"],
  },
  {
    period: { pt: "Desde 2022", en: "Since 2022" },
    company: "Freelance",
    role: {
      pt: "Designer Gráfica & Social Media Manager",
      en: "Graphic Designer & Social Media Manager",
    },
    description: {
      pt: "Trabalho com identidades visuais, publicidade, web design, design editorial e estratégias de marketing personalizadas. Paralelamente faço gestão de redes sociais, desenvolvendo planos estratégicos específicos para cada cliente.",
      en: "I work on visual identities, advertising, web design, editorial design and tailored marketing strategies. Alongside this, I manage social media, developing specific strategic plans for each client.",
    },
    names: ["Vstyle", "Incontro Bistrot", "Cacau Wine Terrace", "Aleia Treino Canino"],
  },
  {
    period: { pt: "2019 — 2022", en: "2019 — 2022" },
    company: "FMAD",
    role: {
      pt: "Licenciatura em Design Gráfico e Publicidade",
      en: "BA in Graphic Design and Advertising",
    },
    description: {
      pt: "Formação superior centrada em design gráfico, comunicação visual e publicidade.",
      en: "Higher education focused on graphic design, visual communication and advertising.",
    },
    names: [],
  },
];

export const englishServiceGroups = [
  {
    title: "Graphic Design",
    items: [
      "Visual Identity",
      "Advertising Posters",
      "Merchandising",
      "Packaging",
      "Editorial Design",
    ],
  },
  {
    title: "Social Media",
    items: [
      "Image & Video Production and Editing",
      "Strategic Planning",
      "Social Media Management",
      "Post Design",
    ],
  },
  { title: "Graphic Arts", items: ["Drawing", "Illustration", "Ceramics"] },
];

const tools = [
  { name: "Adobe Photoshop", src: "/assets/tools/photoshop.svg" },
  { name: "Adobe Illustrator", src: "/assets/tools/illustrator.svg" },
  { name: "Adobe Premiere Pro", src: "/assets/tools/premiere.svg" },
  { name: "Adobe After Effects", src: "/assets/tools/after-effects.svg" },
  { name: "Adobe InDesign", src: "/assets/tools/indesign.svg" },
  { name: "Adobe Lightroom", src: "/assets/tools/lightroom.svg" },
  { name: "Adobe Substance 3D", src: "/assets/tools/substance-3d.svg" },
  { name: "Figma", src: "/assets/tools/figma.webp" },
  { name: "CapCut", src: "/assets/tools/capcut.webp" },
  { name: "Canva", src: "/assets/tools/canva.webp" },
  { name: "Meta", src: "/assets/tools/meta.webp" },
  { name: "Notion", src: "/assets/tools/notion.webp" },
];

export function Arrow({ direction = "right" }: { direction?: "right" | "down" | "up" }) {
  const rotations = { right: "0deg", down: "90deg", up: "-90deg" };
  return (
    <svg
      className="arrow-icon"
      style={{ transform: `rotate(${rotations[direction]})` }}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

function clearSectionHash() {
  if (!window.location.hash) return;
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

function scrollToSection(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  clearSectionHash();
}

export function PortfolioPage() {
  const { language, setLanguage } = useSiteLanguage();
  const visibleProjects = projects.map((project) => ({
    ...project,
    title: language === "EN" ? project.en : project.pt,
  }));
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedRole, setTypedRole] = useState("");
  const journeyRef = useRef<HTMLElement>(null);
  const [openQuote, setOpenQuote] = useState<string | null>(null);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [openService, setOpenService] = useState<string | null>(null);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const serviceDialogRef = useRef<HTMLDialogElement>(null);
  const portfolioDialogRef = useRef<HTMLDialogElement>(null);

  // On mobile, external links open in the same tab so the back button returns to the site;
  // on desktop they keep opening in a new tab.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!window.matchMedia("(max-width: 760px)").matches) return;
      const link = (event.target as Element | null)?.closest?.('a[target="_blank"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      event.preventDefault();
      window.location.href = link.href;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    clearSectionHash();
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main#top > section:not(.hero)'),
    );
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" },
    );

    sections.forEach((section) => {
      section.classList.add("section-transition");
      if (section.getBoundingClientRect().top < window.innerHeight * 0.94) {
        section.classList.add("is-visible");
      } else {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("section-transition", "is-visible"));
    };
  }, []);

  useEffect(() => {
    const dialog = serviceDialogRef.current;
    if (!dialog) return;
    if (openService && !dialog.open) dialog.showModal();
    if (!openService && dialog.open) dialog.close();
  }, [openService]);

  useEffect(() => {
    const dialog = portfolioDialogRef.current;
    if (!dialog) return;
    if (portfolioOpen && !dialog.open) dialog.showModal();
    if (!portfolioOpen && dialog.open) dialog.close();
  }, [portfolioOpen]);

  const closePortfolio = () => {
    const dialog = portfolioDialogRef.current;
    if (dialog && document.fullscreenElement === dialog) void document.exitFullscreen();
    dialog?.classList.remove("is-expanded");
    setPortfolioOpen(false);
  };

  const togglePortfolioFullscreen = async () => {
    const dialog = portfolioDialogRef.current;
    if (!dialog) return;
    try {
      if (document.fullscreenElement === dialog) {
        await document.exitFullscreen();
      } else if (dialog.requestFullscreen) {
        await dialog.requestFullscreen();
      } else {
        dialog.classList.toggle("is-expanded");
      }
    } catch {
      dialog.classList.toggle("is-expanded");
    }
  };

  const isEnglish = language === "EN";

  const copy = isEnglish
    ? {
        nav: ["About", "Work", "Journey", "Exhibitions", "Testimonials", "Services", "Contact"],
        menu: "Open menu",
        heroGreeting: "Hi! I'm Inês Mota",
        heroPrefix: "I am",
        heroRoles: ["a graphic designer", "a social media manager"],
        heroStatic:
          "Inês Mota, graphic designer and social media manager in Porto",
        aboutLead: "Design with ",
        aboutAccent: "strategy",
        aboutEnd: " and focus on results.",
        bio: "I am a graphic designer and social media manager with experience in visual identities, digital content and communication strategies. By combining creativity with strategic thinking, I develop consistent, relevant solutions focused on each brand's goals.",
        stats: [
          { label: "Years of Experience", value: "+4" },
          { label: "Brands", value: "+32" },
          { label: "Social Content", value: "+3,000" },
        ],
        journey: "My journey",
        exhibitions: "Exhibitions",
        selectedBrands: "Selected brands",
        downloadCv: "Download CV",
        services: "My services",
        selectedLead: "Selected",
        selectedEnd: "work",
        viewProject: "View project",
        projectLabel: "View",
        projectOnBehance: "on Behance",
        moreWork: "See more work",
        testimonialLead: "What they say about",
        testimonialEnd: "my work.",
        readMore: "read more...",
        readLess: "show less",
        download: "Download letter",
        linkedin: "Read on LinkedIn",
        contactTitle: "Shall we work together?",
        phone: "PHONE",
        location: "LOCATION",
        rights: "All rights reserved.",
        top: "Back to top",
      }
    : {
        nav: ["Sobre mim", "Trabalhos", "Percurso", "Exposições", "Testemunhos", "Serviços", "Contactos"],
        menu: "Abrir menu",
        heroGreeting: "Olá! Eu sou a Inês Mota",
        heroPrefix: "sou",
        heroRoles: ["designer gráfica", "gestora de redes sociais"],
        heroStatic:
          "Inês Mota, designer gráfica e social media manager no Porto",
        aboutLead: "Design com ",
        aboutAccent: "estratégia",
        aboutEnd: " e foco em resultados.",
        bio: "Sou designer gráfica e social media manager, com experiência na criação de identidades visuais, conteúdos digitais e estratégias de comunicação. Aliando criatividade e pensamento estratégico, desenvolvo soluções consistentes, relevantes e orientadas para os objetivos de cada marca.",
        stats: [
          { label: "Anos de Experiência", value: "+4" },
          { label: "Marcas", value: "+32" },
          { label: "Conteúdos Redes", value: "+3.000" },
        ],
        journey: "O meu percurso",
        exhibitions: "Exposições",
        selectedBrands: "Marcas selecionadas",
        downloadCv: "Descarregar CV",
        services: "Os meus serviços",
        selectedLead: "Trabalho",
        selectedEnd: "selecionado",
        viewProject: "Ver projeto",
        projectLabel: "Ver",
        projectOnBehance: "no Behance",
        moreWork: "Ver mais trabalhos",
        testimonialLead: "O que dizem sobre",
        testimonialEnd: "o meu trabalho.",
        readMore: "ver mais...",
        readLess: "ver menos",
        download: "Descarregar carta",
        linkedin: "Ler no LinkedIn",
        contactTitle: "Vamos trabalhar juntos?",
        phone: "TELEFONE",
        location: "LOCALIZAÇÃO",
        rights: "Todos os direitos reservados.",
        top: "Voltar ao topo",
      };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const roles =
      language === "EN"
        ? ["a graphic designer", "a social media manager"]
        : ["designer gráfica", "gestora de redes sociais"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setTypedRole(roles[0] ?? "");
      return;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeout = 0;

    const type = () => {
      const role = roles[roleIndex] ?? "";

      if (!deleting) {
        characterIndex += 1;
        setTypedRole(role.slice(0, characterIndex));

        if (characterIndex === role.length) {
          deleting = true;
          timeout = window.setTimeout(type, 1500);
          return;
        }
        timeout = window.setTimeout(type, 72);
        return;
      }

      characterIndex -= 1;
      setTypedRole(role.slice(0, characterIndex));

      if (characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timeout = window.setTimeout(type, 320);
        return;
      }
      timeout = window.setTimeout(type, 38);
    };

    setTypedRole("");
    timeout = window.setTimeout(type, 450);

    return () => window.clearTimeout(timeout);
  }, [language]);

  useEffect(() => {
    let frame = 0;

    const section = journeyRef.current;
    const viewport = section?.querySelector<HTMLElement>(".career-viewport");
    if (!section || !viewport) return;

    const updateCards = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportRect = viewport.getBoundingClientRect();
        const viewportCenter = viewportRect.left + viewportRect.width / 2;
        const cards = viewport.querySelectorAll<HTMLElement>(".career-row");
        cards.forEach((card) => {
          const cardRect = card.getBoundingClientRect();
          const offset = (cardRect.left + cardRect.width / 2 - viewportCenter) / viewportRect.width;
          const rotation = Math.max(-7, Math.min(7, offset * 12));
          const scale = 1 - Math.min(Math.abs(offset) * 0.08, 0.06);
          card.style.transform = `rotate(${rotation}deg) scale(${scale})`;
        });

        const distance = Math.max(viewport.scrollWidth - viewport.clientWidth, 1);
        const progress = Math.min(Math.max(viewport.scrollLeft / distance, 0), 1);
        section.style.setProperty("--timeline-progress", String(progress));
      });
    };

    updateCards();
    viewport.addEventListener("scroll", updateCards, { passive: true });
    window.addEventListener("resize", updateCards);

    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", updateCards);
      window.removeEventListener("resize", updateCards);
    };
  }, []);

  return (
    <main id="top">
      <header className={`site-header${scrolled ? " is-compact" : ""}${menuOpen ? " menu-open" : ""}`}>
        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label={isEnglish ? "Main navigation" : "Navegação principal"}
        >
          {["#sobre", "#trabalhos", "#percurso", "#exposicoes", "#testemunhos", "#servicos", "#contactos"].map((href, index) => (
            <a
              key={href}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                setMenuOpen(false);
                scrollToSection(href);
              }}
            >
              {copy.nav[index]}
            </a>
          ))}
          <Link className="nav-menu-only" to="/orcamento" search={{ servico: "design" }} onClick={() => setMenuOpen(false)}>
            {isEnglish ? "Request a quote" : "Pedir orçamento"}
          </Link>
          <a
            className="nav-cv nav-menu-only"
            href={isEnglish ? "/assets/cv-inesmota-2026-en.pdf" : "/assets/cv-inesmota-2026-pt.pdf"}
            download={isEnglish ? "cv-inesmota-2026-en.pdf" : "cv-inesmota-2026-pt.pdf"}
            onClick={() => setMenuOpen(false)}
          >
            {copy.downloadCv} <Arrow direction="down" />
          </a>
          <div className="nav-contact">
            <small>{isEnglish ? "Contact" : "Contactos"}</small>
            <div>
              <a href="mailto:inesmota.design@gmail.com">inesmota.design@gmail.com</a>
              <a href="tel:+351914218101">+351 914 218 101</a>
              <a href="https://www.linkedin.com/in/in%C3%AAsmotadesign" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://www.instagram.com/inesmota.design" target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
          </div>
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={isEnglish ? "Select language" : "Selecionar idioma"}>
            {(["PT", "EN"] as const).map((item) => (
              <button
                key={item}
                className={language === item ? "active" : ""}
                onClick={() => setLanguage(item)}
                aria-pressed={language === item}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={copy.menu}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" aria-label={isEnglish ? "Introduction" : "Apresentação"}>
        <img
          className="hero-image"
          src="/assets/ines-metro-1200.webp"
          srcSet="/assets/ines-metro-480.webp 480w, /assets/ines-metro-768.webp 768w, /assets/ines-metro-1200.webp 1200w, /assets/ines-metro.webp 1366w"
          sizes="100vw"
          width={1366}
          height={768}
          fetchPriority="high"
          decoding="async"
          alt={
            isEnglish
              ? "Inês Mota at a metro station with a moving train"
              : "Inês Mota numa estação de metro com uma carruagem em movimento"
          }
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1 className="animated-intro">
            <span className="hero-static-text">{copy.heroStatic}</span>
            <span className="hero-greeting">{copy.heroGreeting}</span>{" "}
            <span className="hero-role-line" aria-hidden="true">
              <span className="hero-role-prefix">{copy.heroPrefix}</span>{" "}
              <span className="role-switcher">
                <span className="typed-role">{typedRole}</span>
              </span>
            </span>
          </h1>
        </div>
      </section>

      <section className="section about" id="sobre">
        <div className="about-grid">
          <div className="portrait-wrap">
            <img
              src="/assets/ines-about.webp"
              width={448}
              height={598}
              loading="lazy"
              decoding="async"
              alt={
                isEnglish
                  ? "Portrait of Inês Mota sitting in an orange chair"
                  : "Retrato de Inês Mota sentada numa cadeira laranja"
              }
              style={{ opacity: 1 }}
            />
          </div>
          <div className="about-copy">
            <h2>
              {copy.aboutLead}
              <span className="about-accent">{copy.aboutAccent}</span>
              {copy.aboutEnd}
            </h2>
            <ScrollRevealText key={copy.bio} className="bio" text={copy.bio} />
            <div className="about-stats">
              {copy.stats.map((stat) => (
                <article key={stat.label}>
                  <span>{stat.label}</span>
                  <CountUp key={stat.value} value={stat.value} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section work" id="trabalhos">
        <div className="work-heading">
          <h2>
            {copy.selectedLead} {copy.selectedEnd}
            <span className="fg-inline-italic" />
          </h2>
        </div>
        <div className="work-filters" role="group" aria-label={isEnglish ? "Filter by category" : "Filtrar por categoria"}>
          {(Object.keys(categoryLabels) as (Category | "all")[]).map((key) => (
            <button
              key={key}
              type="button"
              className={filter === key ? "active" : ""}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {categoryLabels[key][isEnglish ? "en" : "pt"]}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visibleProjects.filter((p) => filter === "all" || p.category === filter).map((project, index) => (
            <a
              className="project-card"
              key={`${project.href}-${index}`}
              href={project.href}
              target={project.pdf ? "_self" : "_blank"}
              rel="noreferrer"
              aria-haspopup={project.pdf ? "dialog" : undefined}
              onClick={project.pdf ? (event) => {
                event.preventDefault();
                setPortfolioOpen(true);
              } : undefined}
              aria-label={`${copy.projectLabel} ${project.title}${project.pdf ? " (PDF)" : ` ${copy.projectOnBehance}`}`}
            >
              <div className="project-art">
                <img
                  src={variant(project.image, 808)}
                  srcSet={`${variant(project.image, 404)} 404w, ${variant(project.image, 808)} 808w`}
                  sizes="(max-width: 760px) 92vw, 45vw"
                  width={808}
                  height={632}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                />
                <span className="project-overlay" aria-hidden="true" />
                <span className="view-project">
                  {copy.viewProject} <Arrow />
                </span>
              </div>
              <div className="project-meta">
                <h3>{project.title}</h3>
              </div>
            </a>
          ))}
        </div>
        <div className="work-more">
          <a href="https://www.behance.net/inesmotadesign" target="_blank" rel="noreferrer">
            {copy.moreWork} <Arrow />
          </a>
        </div>
      </section>

      <section className="journey" id="percurso" ref={journeyRef}>
        <div className="journey-sticky">
          <div className="journey-heading">
            <h2>{copy.journey}</h2>
          </div>
          <div className="career-viewport">
            <div className="career-list">
              <div className="career-progress" aria-hidden="true" />
              {career.map((step) => (
                <article className="career-row" key={`${step.company}-${step.period.pt}`}>
                  <div className="career-period">
                    <span>{isEnglish ? step.period.en : step.period.pt}</span>
                  </div>
                  <div className="career-main">
                    <h3>{step.company}</h3>
                    <strong>{isEnglish ? step.role.en : step.role.pt}</strong>
                    <p>{isEnglish ? step.description.en : step.description.pt}</p>
                  </div>
                  {step.names.length > 0 && (
                    <div className="career-brands">
                      <small>{copy.selectedBrands}</small>
                      <div>
                        {step.names.map((name) =>
                          brandLinks[name] ? (
                            <a key={name} href={brandLinks[name]} target="_blank" rel="noreferrer">
                              {name}
                            </a>
                          ) : (
                            <span key={name}>{name}</span>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="tools-showcase">
            <div className="tool-logos">
              {tools.map((tool) => (
                <div className="tool-logo" key={tool.name}>
                  <img src={tool.src} alt={tool.name} title={tool.name} width={64} height={64} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
            <a
              className="cv-download"
              href={isEnglish ? "/assets/cv-inesmota-2026-en.pdf" : "/assets/cv-inesmota-2026-pt.pdf"}
              download={isEnglish ? "cv-inesmota-2026-en.pdf" : "cv-inesmota-2026-pt.pdf"}
            >
              {copy.downloadCv} <Arrow direction="down" />
            </a>
          </div>
        </div>
      </section>

      <section className="exhibitions" id="exposicoes">
        <div className="exhibitions-heading">
          <h2>{copy.exhibitions}</h2>
        </div>
        <div className="exhibitions-viewport">
          <div className="exhibitions-list">
            {exhibitions.map((exhibition) => (
              <article className="exhibition-card" key={exhibition.title.pt}>
                <div className="exhibition-media">
                  <img
                    src={variant(exhibition.image, 800)}
                    srcSet={`${variant(exhibition.image, 400)} 400w, ${variant(exhibition.image, 800)} 800w`}
                    sizes="(max-width: 760px) 80vw, 400px"
                    width={800}
                    height={1265}
                    decoding="async"
                    alt={isEnglish ? exhibition.title.en : exhibition.title.pt}
                    loading="lazy"
                  />
                </div>
                <div className="exhibition-info">
                  <span className="exhibition-year">{exhibition.year}</span>
                  <h3>{isEnglish ? exhibition.title.en : exhibition.title.pt}</h3>
                  <strong>{isEnglish ? exhibition.venue.en : exhibition.venue.pt}</strong>
                  <p>{isEnglish ? exhibition.description.en : exhibition.description.pt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials" id="testemunhos">
        <div className="testimonial-heading">
          <h2>
            {copy.testimonialLead}
            <br />
            <span>{copy.testimonialEnd}</span>
          </h2>
        </div>
        <div className="quote-grid">
          {testimonials.map((testimonial) => {
            const isOpen = openQuote === testimonial.id;
            const { excerpt, remainder } = splitTestimonialQuote(
              isEnglish ? testimonial.quote.en : testimonial.quote.pt,
            );
            const quoteId = `testimonial-${testimonial.id}`;
            const letter = testimonial.letter
              ? isEnglish
                ? testimonial.letter.en
                : testimonial.letter.pt
              : undefined;

            return (
              <article className={`quote-card${isOpen ? " is-open" : ""}`} key={testimonial.id}>
                <button
                  type="button"
                  className="quote-toggle"
                  aria-expanded={isOpen}
                  aria-controls={quoteId}
                  onClick={() => setOpenQuote(isOpen ? null : testimonial.id)}
                >
                  <span>{testimonial.name}</span>
                  <span className="quote-toggle-icon" aria-hidden="true">
                    {isOpen
                      ? isEnglish
                        ? "Close"
                        : "Fechar"
                      : isEnglish
                        ? "View"
                        : "Ver"}
                  </span>
                </button>
                <span className="quote-mark">“</span>
                <blockquote id={quoteId}>
                  {excerpt}
                  {remainder ? (
                    <>
                      <span className="quote-full-text" hidden={!isOpen}>
                        {`\n\n${remainder}`}
                      </span>{" "}
                      <button
                        type="button"
                        className="quote-read-more"
                        aria-expanded={isOpen}
                        aria-controls={quoteId}
                        onClick={() => setOpenQuote(isOpen ? null : testimonial.id)}
                      >
                        {isOpen ? copy.readLess : copy.readMore}
                      </button>
                    </>
                  ) : null}
                </blockquote>
                <div className="quote-footer">
                  <div className="author">
                    {testimonial.photo ? (
                      <img
                        className="author-photo"
                        src={testimonial.photo}
                        width={100}
                        height={100}
                        loading="lazy"
                        decoding="async"
                        alt={isEnglish ? `Photo of ${testimonial.name}` : `Fotografia de ${testimonial.name}`}
                      />
                    ) : (
                      <span>{testimonial.initials}</span>
                    )}
                    <div>
                      <strong>
                        {testimonial.profile ? (
                          <a href={testimonial.profile} target="_blank" rel="noreferrer">
                            {testimonial.name}
                          </a>
                        ) : (
                          testimonial.name
                        )}
                      </strong>
                      <small>{isEnglish ? testimonial.role.en : testimonial.role.pt}</small>
                    </div>
                  </div>
                  <div className="testimonial-actions">
                    {testimonial.linkedin ? (
                      <a
                        className="testimonial-action"
                        href={testimonial.linkedin}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {copy.linkedin} <Arrow />
                      </a>
                    ) : null}
                    {letter ? (
                      <a className="testimonial-action" href={letter} download={letter.split("/").pop()}>
                        {copy.download} <Arrow direction="down" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section services" id="servicos">
        <div className="title-row">
          <h2>
            {isEnglish ? "My services" : "Os meus serviços"}
            <span className="fg-inline-italic" />
          </h2>
        </div>
        <div className="service-grid">
          {(isEnglish ? englishServiceGroups : serviceGroups).map((service, groupIndex) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item, itemIndex) => (
                  <li key={item}>
                    <button
                      type="button"
                      className="service-item"
                      aria-haspopup="dialog"
                      onClick={() => setOpenService(serviceGroups[groupIndex]?.items[itemIndex] ?? null)}
                    >
                      <span>↳</span>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="services-quote-link">
          <Link className="primary-button" to="/orcamento" search={{ servico: "design" }}>
            {isEnglish ? "Request a quote" : "Pedir orçamento"} <Arrow />
          </Link>
        </div>
      </section>

      <dialog
        ref={serviceDialogRef}
        className="service-dialog"
        onClose={() => setOpenService(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenService(null);
        }}
        aria-labelledby={(() => {
          const g = serviceGroups.findIndex((x) => x.items.includes(openService ?? ""));
          return g < 0 ? undefined : `service-${g}-${serviceGroups[g]!.items.indexOf(openService!)}-title`;
        })()}
      >
        {serviceGroups.flatMap((group, groupIndex) =>
          group.items.map((serviceName, itemIndex) => {
            const detail = serviceDetails[serviceName];
            if (!detail) return null;
            const lang = isEnglish ? "en" : "pt";
            const name = isEnglish ? englishServiceGroups[groupIndex]?.items[itemIndex] ?? serviceName : serviceName;
            const id = `service-${groupIndex}-${itemIndex}`;
            return (
              <div className="service-dialog-inner" key={id} id={id} hidden={openService !== serviceName}>
                <button type="button" className="service-dialog-close" onClick={() => setOpenService(null)} aria-label={isEnglish ? "Close" : "Fechar"}>
                  ×
                </button>
                <p className="service-dialog-kicker">{isEnglish ? "Service" : "Serviço"}</p>
                <h3 id={`${id}-title`}>{name}</h3>
                <p className="service-dialog-text">{detail.description[lang]}</p>
                <p className="service-dialog-label">{isEnglish ? "What I deliver" : "O que entrego"}</p>
                <ol className="service-dialog-process">
                  {detail.deliverables[lang].map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <Link
                  className="primary-button service-dialog-cta"
                  to="/orcamento"
                  search={{ servico: quoteServiceForGroup(groupIndex) }}
                  onClick={() => setOpenService(null)}
                >
                  {isEnglish ? "Request a quote" : "Pedir orçamento"} <Arrow />
                </Link>
              </div>
            );
          }),
        )}
      </dialog>

      <dialog
        ref={portfolioDialogRef}
        className="portfolio-pdf-dialog"
        aria-labelledby="portfolio-pdf-title"
        onClose={() => setPortfolioOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePortfolio();
        }}
      >
        <div className="portfolio-pdf-shell">
          <div className="portfolio-pdf-toolbar">
            <div>
              <p>{isEnglish ? "Selected work · PDF" : "Trabalho selecionado · PDF"}</p>
              <h2 id="portfolio-pdf-title">{isEnglish ? "Social Media Portfolio" : "Portfólio Social Media"}</h2>
            </div>
            <div className="portfolio-pdf-actions">
              <button type="button" className="portfolio-pdf-control" onClick={() => void togglePortfolioFullscreen()}>
                <span aria-hidden="true">⛶</span>
                {isEnglish ? "Full screen" : "Ecrã inteiro"}
              </button>
              <a className="portfolio-pdf-control" href={SOCIAL_MEDIA_PDF} download="portfolio-social-media-ines-mota.pdf">
                {isEnglish ? "Download PDF" : "Descarregar PDF"} <Arrow direction="down" />
              </a>
              <button type="button" className="portfolio-pdf-close" onClick={closePortfolio} aria-label={isEnglish ? "Close portfolio" : "Fechar portfólio"}>
                ×
              </button>
            </div>
          </div>
          {portfolioOpen ? (
            <Suspense fallback={<p className="portfolio-pdf-status" role="status">{isEnglish ? "Loading portfolio…" : "A carregar portfólio…"}</p>}>
              <PortfolioPdfViewer file={SOCIAL_MEDIA_PDF} language={language} />
            </Suspense>
          ) : null}
        </div>
      </dialog>

      <section className="section contact" id="contactos">
        <div className="contact-intro">
          <h2>
            {copy.contactTitle}
            <br />
            <span className="fg-inline-italic" />
          </h2>
        </div>
        <div className="contact-grid">
          <div className="contact-details">
            <a href="mailto:inesmota.design@gmail.com">
              <span>EMAIL</span>
              <strong>inesmota.design@gmail.com</strong>
            </a>
            <div className="contact-phone">
              <span>{copy.phone}</span>
              <div className="contact-phone-row">
                <a href="tel:+351914218101">
                  <strong>+351 914 218 101</strong>
                </a>
                <a className="whatsapp-button" href="https://wa.me/351914218101" target="_blank" rel="noreferrer">
                  WhatsApp ↗
                </a>
              </div>
            </div>
            <div>
              <span>{copy.location}</span>
              <strong>Porto, Portugal</strong>
            </div>
            <div className="socials">
              <span>SOCIAL</span>
              <a href="https://www.behance.net/inesmotadesign" target="_blank" rel="noreferrer">
                Behance ↗
              </a>
              <a href="https://www.linkedin.com/in/inêsmotadesign" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://www.instagram.com/inesmota.art" target="_blank" rel="noreferrer">
                Instagram art ↗
              </a>
              <a href="https://www.instagram.com/inesmota.design" target="_blank" rel="noreferrer">
                Instagram design ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Inês Mota. {copy.rights}</p>
        <div className="footer-links">
          <Link to="/rgpd">{isEnglish ? "Privacy and data protection" : "Privacidade e Proteção de dados"}</Link>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              clearSectionHash();
              window.scrollTo(0, 0);
            }}
          >
            {copy.top} <Arrow direction="up" />
          </a>
        </div>
      </footer>
    </main>
  );
}
