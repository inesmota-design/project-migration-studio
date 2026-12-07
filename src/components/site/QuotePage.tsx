import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

import { useSiteLanguage } from "@/lib/site-language";
import {
  buildQuotePayload,
  isWeb3FormsSuccess,
  quoteFormNames,
  WEB3FORMS_ENDPOINT,
  parseQuoteService,
  quoteServiceKeys,
  quoteQuestionVisibility,
  quoteSubmissionSchema,
  type QuoteServiceKey,
} from "@/lib/quote-form";
import { englishServiceGroups, serviceGroups } from "./Portfolio";

const serviceLabels: Record<QuoteServiceKey, { pt: string; en: string; submission: string }> = {
  design: { pt: "Design Gráfico", en: "Graphic Design", submission: "Design Gráfico" },
  "social-media": { pt: "Social Media", en: "Social Media", submission: "Social Media" },
  "artes-graficas": { pt: "Artes Gráficas", en: "Graphic Arts", submission: "Artes Gráficas" },
};

const quoteCopy = {
  pt: {
    back: "Voltar ao site",
    titleLead: "Vamos criar algo",
    titleAccent: "intenção.",
    directTitle: "Preferes falar diretamente?",
    directText: "Também podes enviar o teu pedido por email ou WhatsApp.",
    whatsapp: "Enviar mensagem",
    serviceLegend: "Que tipo de serviço procuras?",
    aboutYou: "Sobre ti e o teu projeto",
    name: "Nome",
    namePlaceholder: "O teu nome",
    email: "Email",
    emailPlaceholder: "nome@empresa.com",
    phone: "Telemóvel/WhatsApp",
    phonePlaceholder: "+351 000 000 000",
    social: "Instagram ou Website",
    socialPlaceholder: "@marca ou www.marca.com",
    company: "Nome da empresa",
    companyPlaceholder: "O nome da tua marca ou negócio",
    optional: "Opcional",
    businessSize: "Tamanho do negócio",
    industry: "Qual é a área da marca?",
    industryPlaceholder: "Ex.: restauração, moda, tecnologia…",
    hasSocial: "Já tens redes sociais?",
    yes: "Sim",
    no: "Ainda não",
    whichSocial: "Se sim, quais?",
    whichSocialPlaceholder: "Indica as plataformas e os nomes de utilizador",
    help: "Como posso ajudar?",
    helpHint: "Escolha quantos precisar.",
    budget: "Qual é o orçamento disponível?",
    budgetPlaceholder: "Escreve o valor ou intervalo que tens disponível",
    artDetails: "Fala-me melhor do que procuras :)",
    artPlaceholder: "Descreve a ideia do desenho, ilustração ou peça que tens em mente.",
    fileLink: "Link para ficheiros ou referências (Drive, WeTransfer, Dropbox…)",
    fileLinkPlaceholder: "https://drive.google.com/… ou https://wetransfer.com/…",
    dimensions: "Que medidas procuras?",
    dimensionsPlaceholder: "Ex.: A4 ou 30 × 40 cm",
    brandDetails: "Fala-me um pouco da tua marca :)",
    brandPlaceholder: "Conta-me a história da marca, o que faz e para quem.",
    deadline: "Tens algum prazo para este projeto?",
    deadlinePlaceholder: "Uma data, um mês ou uma indicação de urgência",
    more: "Algo mais que devo saber?",
    morePlaceholder: "Partilha contexto, referências ou qualquer detalhe importante.",
    source: "Como conheceste o meu trabalho?",
    referral: "Posso saber de quem? :)",
    referralPlaceholder: "Nome de quem te recomendou o meu trabalho",
    submit: "Enviar pedido de orçamento",
    submitting: "A enviar…",
    successTitle: "Obrigada pelo teu pedido.",
    successText: "As respostas foram enviadas. Vou analisar os detalhes e responder através do contacto que indicaste.",
    another: "Enviar outro pedido",
    errorTitle: "Não foi possível enviar o pedido.",
    errorText: "Tenta novamente ou envia os detalhes diretamente para",
    nameError: "Indica o teu nome.",
    emailError: "Indica um email válido.",
    phoneError: "Usa apenas números, espaços e os símbolos habituais de telefone.",
    genericError: "Revê este campo antes de enviar.",
    home: "Voltar à página inicial",
    rights: "Todos os direitos reservados.",
    privacyNote: "Os teus dados serão usados apenas para responder ao pedido e gerir uma eventual proposta. Consulta como são tratados na página",
  },
  en: {
    back: "Back to the site",
    titleLead: "Let's create something",
    titleAccent: "intention.",
    directTitle: "Prefer to talk directly?",
    directText: "You can also send your request by email or WhatsApp.",
    whatsapp: "Send a message",
    serviceLegend: "What kind of service are you looking for?",
    aboutYou: "About you and your project",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "name@company.com",
    phone: "Phone/WhatsApp",
    phonePlaceholder: "+351 000 000 000",
    social: "Instagram or Website",
    socialPlaceholder: "@brand or www.brand.com",
    company: "Company name",
    companyPlaceholder: "Your brand or business name",
    optional: "Optional",
    businessSize: "Business size",
    industry: "What industry is your brand in?",
    industryPlaceholder: "E.g. hospitality, fashion, technology…",
    hasSocial: "Do you already have social media channels?",
    yes: "Yes",
    no: "Not yet",
    whichSocial: "If so, which ones?",
    whichSocialPlaceholder: "List the platforms and usernames",
    help: "How can I help you?",
    helpHint: "Choose as many as you need.",
    budget: "What budget do you have available?",
    budgetPlaceholder: "Write the amount or range you have available",
    artDetails: "Tell me more about what you're looking for :)",
    artPlaceholder: "Describe the drawing, illustration or piece you have in mind.",
    fileLink: "Link to files or references (Drive, WeTransfer, Dropbox…)",
    fileLinkPlaceholder: "https://drive.google.com/… or https://wetransfer.com/…",
    dimensions: "What dimensions are you looking for?",
    dimensionsPlaceholder: "E.g. A4 or 30 × 40 cm",
    brandDetails: "Tell me a little about your brand :)",
    brandPlaceholder: "Tell me your brand's story, what it does and who it's for.",
    deadline: "Do you have a deadline for this project?",
    deadlinePlaceholder: "A date, a month or an indication of urgency",
    more: "Anything else I should know?",
    morePlaceholder: "Share context, references or any important detail.",
    source: "How did you find my work?",
    referral: "May I ask who? :)",
    referralPlaceholder: "Name of the person who recommended my work",
    submit: "Send quote request",
    submitting: "Sending…",
    successTitle: "Thank you for your request.",
    successText: "Your answers have been sent. I'll review the details and reply using the contact you provided.",
    another: "Send another request",
    errorTitle: "Your request could not be sent.",
    errorText: "Try again or send the details directly to",
    nameError: "Please enter your name.",
    emailError: "Please enter a valid email address.",
    phoneError: "Use only numbers, spaces and standard phone symbols.",
    genericError: "Check this field before submitting.",
    home: "Back to the home page",
    rights: "All rights reserved.",
    privacyNote: "Your data will only be used to answer your request and manage a possible proposal. Read how it is handled on the",
  },
};

const businessSizes = [
  { value: "1 pessoa", label: { pt: "1 pessoa", en: "1 person" } },
  { value: "2–10", label: { pt: "2–10 pessoas", en: "2–10 people" } },
  { value: "11–50", label: { pt: "11–50 pessoas", en: "11–50 people" } },
  { value: "Mais de 50", label: { pt: "Mais de 50 pessoas", en: "More than 50 people" } },
];

const sources = [
  { value: "Instagram", label: "Instagram" },
  { value: "Google", label: "Google" },
  { value: "Recomendação", label: { pt: "Recomendação", en: "Referral" } },
  { value: "Behance", label: "Behance" },
  { value: "Outro", label: { pt: "Outro", en: "Other" } },
];

type Language = "pt" | "en";
type FieldErrors = {
  nome?: string;
  email?: string;
  telemovel?: string;
  [key: string]: string | undefined;
};

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  error: string | undefined;
  type?: string;
  required?: boolean;
  optionalLabel?: string;
  placeholder?: string;
  autoComplete?: string;
  maxLength: number;
  multiline?: boolean;
};

function TextField({
  id,
  name,
  label,
  error,
  type = "text",
  required = false,
  optionalLabel,
  placeholder,
  autoComplete,
  maxLength,
  multiline = false,
}: TextFieldProps) {
  return (
    <div className={`quote-field${error ? " has-error" : ""}`}>
      <label htmlFor={id} className="quote-field-label">
        <span>{label}{required && <span className="quote-required" aria-hidden="true"> *</span>}</span>
        {optionalLabel && <small>{optionalLabel}</small>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error && <span className="quote-field-error" id={`${id}-error`} role="alert">{error}</span>}
    </div>
  );
}

type Choice = { value: string; label: string };
type ChoiceGroupProps = {
  legend: string;
  name: string;
  options: Choice[];
  type?: "radio" | "checkbox";
  hint?: string;
  onChange?: (value: string) => void;
};

function ChoiceGroup({ legend, name, options, type = "radio", hint, onChange }: ChoiceGroupProps) {
  return (
    <fieldset className="quote-choice-group">
      <legend>{legend}</legend>
      {hint && <p>{hint}</p>}
      <div className="quote-choices">
        {options.map((option) => (
          <label className="quote-choice" key={option.value}>
            <input
              type={type}
              name={name}
              value={option.value}
              onChange={() => onChange?.(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function QuotePage() {
  const { language, setLanguage } = useSiteLanguage();
  const isEnglish = language === "EN";
  const lang: Language = isEnglish ? "en" : "pt";
  const copy = quoteCopy[lang];
  const search = useSearch({ from: "/orcamento" });
  const navigate = useNavigate({ from: "/orcamento" });
  const selected = parseQuoteService(search.servico);
  const questions = quoteQuestionVisibility(selected);
  const selectedIndex = quoteServiceKeys.indexOf(selected);
  const [hasSocial, setHasSocial] = useState("");
  const [source, setSource] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    setHasSocial("");
    setSource("");
    setErrors({});
    setStatus("idle");
  }, [selected]);

  useEffect(() => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      root.style.scrollBehavior = previousBehavior;
    });
    return () => {
      window.cancelAnimationFrame(frame);
      root.style.scrollBehavior = previousBehavior;
    };
  }, []);

  // Match the home page: external links stay in-tab on mobile and open a new tab on desktop.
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

  const portugueseServices = serviceGroups[selectedIndex]?.items ?? [];
  const translatedServices = englishServiceGroups[selectedIndex]?.items ?? [];
  const serviceOptions = portugueseServices.map((value, index) => ({
    value,
    label: isEnglish ? translatedServices[index] ?? value : value,
  }));

  const selectService = (service: QuoteServiceKey) => {
    if (service === selected) return;
    navigate({ to: "/orcamento", search: { servico: service }, replace: true });
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = quoteSubmissionSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field !== "string" || nextErrors[field]) return;
        if (field === "nome") nextErrors[field] = copy.nameError;
        else if (field === "email") nextErrors[field] = copy.emailError;
        else if (field === "telemovel") nextErrors[field] = copy.phoneError;
        else nextErrors[field] = copy.genericError;
      });
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    if (formData.get("bot-field")) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    try {
      const payload = buildQuotePayload(formData, selected, serviceLabels[selected].submission);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json();
      if (!response.ok || !isWeb3FormsSuccess(result)) throw new Error("Web3Forms submission failed");
      form.reset();
      setHasSocial("");
      setSource("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="quote-page">
      <header className="quote-header">
        <Link to="/" className="quote-brand" aria-label={copy.back}>
          Inês Mota<span>®</span>
        </Link>
        <div className="quote-header-actions">
          <div className="language-switch" aria-label={isEnglish ? "Select language" : "Selecionar idioma"}>
            {(["PT", "EN"] as const).map((item) => (
              <Button
                key={item}
                type="button"
                className={language === item ? "active" : ""}
                onClick={() => setLanguage(item)}
                aria-pressed={language === item}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <section className="quote-intro" aria-labelledby="quote-title">
        <div>
          <h1 id="quote-title">{copy.titleLead.trimEnd()}<span className="quote-title-ending"> {isEnglish ? "with" : "com"} <em>{copy.titleAccent}</em></span></h1>
        </div>
      </section>

      <div className="quote-layout">
        <aside className="quote-aside">
          <div>
            <h2>{copy.directTitle}</h2>
            <p>{copy.directText}</p>
          </div>
          <div className="quote-direct-links">
            <a href="mailto:inesmota.design@gmail.com">
              <span>Email</span>
              <strong>inesmota.design@gmail.com</strong>
            </a>
            <a href="https://wa.me/351914218101" target="_blank" rel="noreferrer">
              <span>WhatsApp</span>
              <strong>{copy.whatsapp} ↗</strong>
            </a>
          </div>
        </aside>

        <div className="quote-form-wrap" aria-live="polite">
          {status === "success" ? (
            <section className="quote-success" role="status">
              <span className="quote-success-mark" aria-hidden="true">✓</span>
              <h2>{copy.successTitle}</h2>
              <p>{copy.successText}</p>
              <Button type="button" className="quote-submit" onClick={() => setStatus("idle")}>
                {copy.another} <span aria-hidden="true">↗</span>
              </Button>
            </section>
          ) : (
            <form
              className="quote-form"
              name={quoteFormNames[selected]}
              method="POST"
              action={WEB3FORMS_ENDPOINT}
              noValidate
              onSubmit={submitForm}
            >
              <input type="hidden" name="servico_escolhido" value={serviceLabels[selected].submission} />
              <p className="quote-honeypot" aria-hidden="true">
                <label>Não preencher / Do not fill <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
              </p>

              <fieldset className="quote-service-selector">
                <legend>{copy.serviceLegend}</legend>
                <div>
                  {quoteServiceKeys.map((service) => (
                    <Button
                      key={service}
                      type="button"
                      className={selected === service ? "active" : ""}
                      aria-pressed={selected === service}
                      onClick={() => selectService(service)}
                    >
                      <span>{serviceLabels[service][lang]}</span>
                    </Button>
                  ))}
                </div>
              </fieldset>

              <h2 className="quote-form-section-title">{copy.aboutYou}</h2>
              <div className="quote-fields-grid">
                <TextField id="quote-name" name="nome" label={copy.name} required error={errors.nome} maxLength={100} placeholder={copy.namePlaceholder} autoComplete="name" />
                <TextField id="quote-email" name="email" label={copy.email} type="email" required error={errors.email} maxLength={255} placeholder={copy.emailPlaceholder} autoComplete="email" />
                <TextField id="quote-phone" name="telemovel" label={copy.phone} type="tel" optionalLabel={copy.optional} error={errors.telemovel} maxLength={30} placeholder={copy.phonePlaceholder} autoComplete="tel" />
                <TextField id="quote-social" name="instagram_website" label={copy.social} optionalLabel={copy.optional} error={errors["instagram_website"]} maxLength={255} placeholder={copy.socialPlaceholder} />
                <TextField id="quote-company" name="empresa" label={copy.company} optionalLabel={copy.optional} error={errors["empresa"]} maxLength={120} placeholder={copy.companyPlaceholder} autoComplete="organization" />
              </div>

              <div className="quote-dynamic-fields" key={selected}>
                {questions.businessSize && <ChoiceGroup
                  legend={copy.businessSize}
                  name="tamanho_negocio"
                  options={businessSizes.map((option) => ({ value: option.value, label: option.label[lang] }))}
                />}

                {selected === "design" && (
                  <TextField id="quote-industry" name="area_marca" label={copy.industry} error={errors["area_marca"]} maxLength={160} placeholder={copy.industryPlaceholder} />
                )}

                {selected === "social-media" && (
                  <>
                    <ChoiceGroup
                      legend={copy.hasSocial}
                      name="redes_sociais"
                      options={[
                        { value: "Sim", label: copy.yes },
                        { value: "Ainda não", label: copy.no },
                      ]}
                      onChange={(value) => { setHasSocial(value); setErrors((prev) => ({ ...prev, quais_redes: undefined })); }}
                    />
                    {hasSocial === "Sim" && (
                      <TextField id="quote-which-social" name="quais_redes" label={copy.whichSocial} error={errors["quais_redes"]} maxLength={500} placeholder={copy.whichSocialPlaceholder} />
                    )}
                  </>
                )}

                <ChoiceGroup legend={copy.help} hint={copy.helpHint} name="como_posso_ajudar" type="checkbox" options={serviceOptions} />

                {questions.artDetails && <>
                  <TextField id="quote-art-details" name="ideia_arte" label={copy.artDetails} error={errors["ideia_arte"]} maxLength={2000} placeholder={copy.artPlaceholder} multiline />
                  <TextField id="quote-file-link" name="link_ficheiros" label={copy.fileLink} optionalLabel={copy.optional} error={errors["link_ficheiros"]} maxLength={1000} placeholder={copy.fileLinkPlaceholder} />
                  <TextField id="quote-dimensions" name="medidas" label={copy.dimensions} error={errors["medidas"]} maxLength={160} placeholder={copy.dimensionsPlaceholder} />
                </>}
                {questions.brandDetails && <TextField id="quote-brand-details" name="sobre_marca" label={copy.brandDetails} error={errors["sobre_marca"]} maxLength={2000} placeholder={copy.brandPlaceholder} multiline />}
                {questions.budget && <TextField id="quote-budget" name="orcamento" label={copy.budget} error={errors["orcamento"]} maxLength={120} placeholder={copy.budgetPlaceholder} />}
                {questions.deadline && <TextField id="quote-deadline" name="prazo" label={copy.deadline} error={errors["prazo"]} maxLength={160} placeholder={copy.deadlinePlaceholder} />}
                <TextField id="quote-more" name="mensagem" label={copy.more} error={errors["mensagem"]} maxLength={2000} placeholder={copy.morePlaceholder} multiline />

                <ChoiceGroup
                  legend={copy.source}
                  name="como_conheceu"
                  options={sources.map((option) => ({
                    value: option.value,
                    label: typeof option.label === "string" ? option.label : option.label[lang],
                  }))}
                  onChange={(value) => { setSource(value); setErrors((prev) => ({ ...prev, recomendacao_de: undefined })); }}
                />
                {source === "Recomendação" && (
                  <TextField id="quote-referral" name="recomendacao_de" label={copy.referral} error={errors["recomendacao_de"]} maxLength={120} placeholder={copy.referralPlaceholder} />
                )}
              </div>

              {status === "error" && (
                <div className="quote-submit-error" role="alert">
                  <strong>{copy.errorTitle}</strong>
                  <p>{copy.errorText} <a href="mailto:inesmota.design@gmail.com">inesmota.design@gmail.com</a>.</p>
                </div>
              )}

              <Button type="submit" className="quote-submit" disabled={status === "submitting"}>
                {status === "submitting" ? copy.submitting : copy.submit}
                <span aria-hidden="true">↗</span>
              </Button>
              <p className="quote-privacy-note">
                {copy.privacyNote} <Link to="/rgpd">{isEnglish ? "Privacy and data protection" : "Privacidade e Proteção de dados"}</Link>.
              </p>
            </form>
          )}
        </div>
      </div>

      <footer className="quote-footer">
        <p>© 2026 Inês Mota. {copy.rights}</p>
        <div className="quote-footer-links">
          <Link to="/rgpd">{isEnglish ? "Privacy and data protection" : "Privacidade e Proteção de dados"}</Link>
          <Link to="/">{copy.home} ↗</Link>
        </div>
      </footer>
    </main>
  );
}
