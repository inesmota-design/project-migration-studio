import { useEffect } from "react";
import { Link } from "@tanstack/react-router";

import { useSiteLanguage } from "@/lib/site-language";

type PrivacyLink = { label: string; href: string };
type PrivacySection = { title: string; paragraphs: string[]; links?: PrivacyLink[] };

const privacyCopy = {
  pt: {
    back: "Voltar à página inicial",
    eyebrow: "Privacidade e Proteção de dados",
    title: "Privacidade e",
    accent: "Proteção de dados",
    updated: "Última atualização: 7 de dezembro de 2026.",
    intro:
      "Esta página explica que dados são tratados quando visitas este site ou envias um pedido de orçamento, por que motivo são necessários e como podes exercer os teus direitos.",
    rights: "Todos os direitos reservados.",
    sections: [
      {
        title: "1. Quem é responsável pelos teus dados",
        paragraphs: [
          "A responsável pelo tratamento é Inês Mota, designer gráfica e social media manager, Porto, Portugal. Para qualquer questão sobre privacidade ou para exerceres os teus direitos, contacta inesmota.design@gmail.com.",
        ],
        links: [{ label: "inesmota.design@gmail.com", href: "mailto:inesmota.design@gmail.com" }],
      },
      {
        title: "2. Pedidos de orçamento",
        paragraphs: [
          "Quando envias o formulário, são tratados o nome, o email e as respostas que escolheres fornecer, como telefone/WhatsApp, Instagram ou website, empresa, necessidades do projeto, orçamento, prazo e ligações para referências.",
          "Estes dados servem para responder ao pedido, preparar uma proposta e gerir uma eventual relação profissional. O formulário não aceita anexos; em Artes Gráficas podes partilhar voluntariamente uma ligação para ficheiros ou referências.",
        ],
      },
      {
        title: "3. Fundamento e conservação",
        paragraphs: [
          "O tratamento baseia-se nas diligências pré-contratuais realizadas a teu pedido e no interesse legítimo em responder e acompanhar o contacto. Se o pedido resultar num projeto, os dados podem também ser necessários para executar o contrato e cumprir obrigações legais.",
          "Os pedidos que não resultam num projeto são conservados durante 12 meses. Quando existe um projeto, os dados são conservados durante a relação profissional e pelos prazos legais aplicáveis. Os dados podem ser eliminados mais cedo quando deixarem de ser necessários, sem prejuízo de obrigações legais de conservação.",
        ],
      },
      {
        title: "4. Envio através de Web3Forms",
        paragraphs: [
          "O formulário usa o Web3Forms para entregar as respostas por email. O fornecedor recebe e trata os dados enviados, incluindo o nome e o email para resposta, de acordo com os seus próprios termos e política de privacidade. Não envies dados sensíveis através do formulário.",
        ],
        links: [{ label: "Política de privacidade do Web3Forms", href: "https://web3forms.com/privacy" }],
      },
      {
        title: "5. Estatísticas de visita",
        paragraphs: [
          "A Lovable recolhe estatísticas de visita por nós. Esta contagem não usa cookies, não guarda nada no teu dispositivo, não conserva endereços IP e não te identifica.",
          "São registadas as páginas visitadas, a origem da visita, o país, o navegador, o sistema operativo, o tipo de dispositivo, o tempo de permanência, a velocidade de carregamento, erros e cliques. Registamos cliques e outras ações para todos os visitantes, exceto quando o navegador envia um sinal Global Privacy Control.",
          "Contamos estatísticas básicas para todos os visitantes: páginas visitadas, tempo na página, velocidade e erros, sem cookies e sem identificar a pessoa. Os dados detalhados são conservados durante 90 dias e os resumos diários durante um ano. A política de privacidade da Lovable explica como trata estes dados.",
        ],
        links: [{ label: "Política de privacidade da Lovable", href: "https://lovable.dev/privacy" }],
      },
      {
        title: "6. Cookies e alojamento",
        paragraphs: [
          "O nosso fornecedor de alojamento define um cookie estritamente necessário. Garante que todas as páginas carregadas provêm da mesma versão do site, não contém informação sobre ti e expira no prazo de 7 dias.",
          "A infraestrutura de alojamento e distribuição pode tratar dados técnicos de ligação necessários para disponibilizar o site, manter a segurança e prevenir abusos.",
        ],
      },
      {
        title: "7. Ligações externas e transferências",
        paragraphs: [
          "Ao abrires LinkedIn, Behance, Instagram, WhatsApp ou outras ligações externas, esses serviços passam a tratar dados segundo as suas próprias políticas. Alguns fornecedores podem tratar dados fora do Espaço Económico Europeu, recorrendo às garantias previstas na legislação aplicável.",
          "Não vendemos dados pessoais e não são tomadas decisões exclusivamente automatizadas com efeitos jurídicos ou significativos.",
        ],
      },
      {
        title: "8. Os teus direitos",
        paragraphs: [
          "Podes pedir acesso, retificação, apagamento, limitação, oposição e, quando aplicável, portabilidade dos teus dados. Podes também apresentar uma reclamação à Comissão Nacional de Proteção de Dados (CNPD).",
          "Para exerceres um direito, envia um email para inesmota.design@gmail.com. Poderá ser necessário confirmar a tua identidade antes de responder ao pedido.",
        ],
        links: [{ label: "Site da CNPD", href: "https://www.cnpd.pt/" }],
      },
      {
        title: "9. Alterações a esta informação",
        paragraphs: [
          "Esta página pode ser atualizada quando os serviços usados ou as regras aplicáveis mudarem. A data no início indica a versão mais recente.",
        ],
      },
    ] satisfies PrivacySection[],
  },
  en: {
    back: "Back to the home page",
    eyebrow: "Privacy and data protection",
    title: "Privacy and",
    accent: "data protection",
    updated: "Last updated: December 7, 2026.",
    intro:
      "This page explains what data is processed when you visit this site or send a quote request, why it is needed and how you can exercise your rights.",
    rights: "All rights reserved.",
    sections: [
      {
        title: "1. Who is responsible for your data",
        paragraphs: [
          "The data controller is Inês Mota, graphic designer and social media manager, Porto, Portugal. For any privacy question or to exercise your rights, contact inesmota.design@gmail.com.",
        ],
        links: [{ label: "inesmota.design@gmail.com", href: "mailto:inesmota.design@gmail.com" }],
      },
      {
        title: "2. Quote requests",
        paragraphs: [
          "When you submit the form, your name, email and the answers you choose to provide are processed, such as phone/WhatsApp, Instagram or website, company, project needs, budget, deadline and links to references.",
          "This data is used to answer your request, prepare a proposal and manage any resulting professional relationship. The form does not accept attachments; under Graphic Arts you may voluntarily share a link to files or references.",
        ],
      },
      {
        title: "3. Legal basis and retention",
        paragraphs: [
          "Processing is based on pre-contractual steps taken at your request and the legitimate interest in answering and following up on your enquiry. If the request becomes a project, data may also be needed to perform the contract and meet legal obligations.",
          "Requests that do not become projects are kept for 12 months. Where a project goes ahead, data is kept for the professional relationship and applicable legal periods. Data may be deleted earlier when no longer needed, subject to legal retention duties.",
        ],
      },
      {
        title: "4. Delivery through Web3Forms",
        paragraphs: [
          "The form uses Web3Forms to deliver answers by email. The provider receives and processes the submitted data, including your name and reply email, under its own terms and privacy policy. Please do not send sensitive data through the form.",
        ],
        links: [{ label: "Web3Forms privacy policy", href: "https://web3forms.com/privacy" }],
      },
      {
        title: "5. Visitor statistics",
        paragraphs: [
          "Lovable collects visitor statistics for us. This counting uses no cookies, stores nothing on your device, does not retain IP addresses and does not identify you.",
          "It records pages visited, referral source, country, browser, operating system, device type, time on site, loading speed, errors and clicks. We record clicks and other actions for every visitor unless the browser sends a Global Privacy Control signal.",
          "We count basic statistics for every visitor: pages visited, time on page, speed and errors, without cookies and without identifying anyone. Detailed data is kept for 90 days and daily summaries for one year. Lovable's privacy policy explains how it handles this data.",
        ],
        links: [{ label: "Lovable privacy policy", href: "https://lovable.dev/privacy" }],
      },
      {
        title: "6. Cookies and hosting",
        paragraphs: [
          "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
          "The hosting and distribution infrastructure may process technical connection data needed to deliver the site, maintain security and prevent abuse.",
        ],
      },
      {
        title: "7. External links and transfers",
        paragraphs: [
          "When you open LinkedIn, Behance, Instagram, WhatsApp or other external links, those services process data under their own policies. Some providers may process data outside the European Economic Area using safeguards provided for under applicable law.",
          "We do not sell personal data and do not make solely automated decisions with legal or similarly significant effects.",
        ],
      },
      {
        title: "8. Your rights",
        paragraphs: [
          "You may request access, rectification, erasure, restriction, objection and, where applicable, data portability. You may also complain to the Portuguese Data Protection Authority (CNPD).",
          "To exercise a right, email inesmota.design@gmail.com. We may need to confirm your identity before answering the request.",
        ],
        links: [{ label: "CNPD website", href: "https://www.cnpd.pt/" }],
      },
      {
        title: "9. Changes to this information",
        paragraphs: [
          "This page may be updated when the services used or applicable rules change. The date at the top identifies the latest version.",
        ],
      },
    ] satisfies PrivacySection[],
  },
};

export function PrivacyPage() {
  const { language, setLanguage } = useSiteLanguage();
  const copy = language === "EN" ? privacyCopy.en : privacyCopy.pt;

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

  return (
    <main className="privacy-page">
      <header className="quote-header">
        <Link to="/" className="quote-brand" aria-label={copy.back}>
          Inês Mota<span>®</span>
        </Link>
        <div className="language-switch" aria-label={language === "EN" ? "Select language" : "Selecionar idioma"}>
          {(["PT", "EN"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={language === item ? "active" : ""}
              onClick={() => setLanguage(item)}
              aria-pressed={language === item}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <article className="privacy-content">
        <header className="privacy-intro">
          <p className="quote-eyebrow">{copy.eyebrow}</p>
          <h1>
            {copy.title} <em>{copy.accent}</em>
          </h1>
          <p className="privacy-lead">{copy.intro}</p>
          <p className="privacy-updated">{copy.updated}</p>
        </header>

        <div className="privacy-sections">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.links?.map((link) => (
                <a
                  key={link.href}
                  className="privacy-link"
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {link.label} {link.href.startsWith("http") ? "↗" : ""}
                </a>
              ))}
            </section>
          ))}
        </div>
      </article>

      <footer className="privacy-footer">
        <p>© 2026 Inês Mota. {copy.rights}</p>
        <Link to="/">{copy.back} ↗</Link>
      </footer>
    </main>
  );
}
