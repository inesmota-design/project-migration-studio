type L = { pt: string; en: string };
export type ServiceDetail = {
  description: L;
  deliverables: { pt: string[]; en: string[] };
  time: L;
  price: L;
};

const rev = { pt: "2 rondas de revisão incluídas", en: "2 rounds of revisions included" };
const s = (
  description: L,
  items: [string, string][],
  time: L,
  price: L,
): ServiceDetail => ({
  description,
  deliverables: { pt: items.map((i) => i[0]), en: items.map((i) => i[1]) },
  time,
  price,
});
const R: [string, string] = [rev.pt, rev.en];

/** Keyed by the Portuguese service name. Copy and prices supplied by Inês. */
export const serviceDetails: Record<string, ServiceDetail> = {
  "Identidade Visual": s(
    { pt: "A criação da imagem da tua marca: logótipo, cores, tipografia e a forma como tudo funciona em conjunto. Serve para a tua marca ser reconhecida e transmitir confiança.", en: "Creating your brand's image: logo, colours, typography and how it all works together, so your brand is recognised and builds trust." },
    [["Briefing e pesquisa de referências", "Briefing and reference research"], ["Logótipo (versões principal, secundária e símbolo)", "Logo (primary, secondary and symbol versions)"], ["Paleta de cores e tipografia", "Colour palette and typography"], ["Mini manual de identidade (PDF)", "Mini brand guidelines (PDF)"], ["Ficheiros finais para impressão e digital", "Final files for print and digital"], R],
    { pt: "2 a 4 semanas", en: "2 to 4 weeks" },
    { pt: "A partir de 450€", en: "From €450" },
  ),
  "Cartazes Publicitários": s(
    { pt: "Cartazes pensados para captar atenção e comunicar uma mensagem de forma imediata, seja para um evento, campanha ou promoção.", en: "Posters designed to grab attention and deliver a message instantly, for an event, campaign or promotion." },
    [["Conceito e composição gráfica", "Concept and layout"], ["Adaptação a vários formatos (impressão e digital)", "Adaptation to several formats (print and digital)"], ["Ficheiros prontos para gráfica", "Print-ready files"], R],
    { pt: "3 a 7 dias úteis", en: "3 to 7 working days" },
    { pt: "A partir de 70€", en: "From €70" },
  ),
  Merchandising: s(
    { pt: "Design de peças que levam a tua marca para o mundo físico: t-shirts, sweats, tote bags, canecas, brindes e afins.", en: "Design of items that take your brand into the physical world: t-shirts, sweatshirts, tote bags, mugs, giveaways and more." },
    [["Conceito e design da(s) peça(s)", "Concept and design of the item(s)"], ["Mockups para aprovação", "Mockups for approval"], ["Ficheiros de produção para o fornecedor", "Production files for the supplier"], R],
    { pt: "1 a 2 semanas", en: "1 to 2 weeks" },
    { pt: "A partir de 120€ (por linha de produto)", en: "From €120 (per product line)" },
  ),
  Packaging: s(
    { pt: "Design de embalagens e rótulos que protegem o produto, mas também o vendem. É o primeiro contacto físico do cliente com a tua marca.", en: "Packaging and label design that protects the product and also sells it — the customer's first physical contact with your brand." },
    [["Conceito e direção visual", "Concept and visual direction"], ["Design da embalagem ou rótulo (planificação)", "Packaging or label design (dieline)"], ["Mockups realistas", "Realistic mockups"], ["Ficheiros finais para produção, com especificações de impressão", "Final production files with print specifications"], R],
    { pt: "2 a 4 semanas", en: "2 to 4 weeks" },
    { pt: "A partir de 250€ (por produto ou rótulo)", en: "From €250 (per product or label)" },
  ),
  "Design Editorial": s(
    { pt: "Layout de materiais com mais conteúdo, como menus, folhetos, brochuras, catálogos, revistas e apresentações, com hierarquia clara e leitura agradável.", en: "Layout for content-rich materials such as menus, flyers, brochures, catalogues, magazines and presentations, with clear hierarchy and pleasant reading." },
    [["Estrutura e grelha de paginação", "Structure and layout grid"], ["Design e paginação completa", "Full design and layout"], ["Tratamento de imagens e texto", "Image and text treatment"], ["Ficheiros finais para impressão e/ou digital", "Final files for print and/or digital"], R],
    { pt: "1 a 3 semanas, conforme o número de páginas", en: "1 to 3 weeks, depending on page count" },
    { pt: "A partir de 180€", en: "From €180" },
  ),
  "Captação e Edição de Imagem e Vídeo": s(
    { pt: "Num único serviço, capto conteúdos de imagem e vídeo para a tua marca e faço a edição de imagem e vídeo, entregando conteúdos tratados e prontos a publicar.", en: "In one combined service, I produce image and video content for your brand and edit both images and videos, delivering polished content that is ready to publish." },
    [["Preparação da sessão (ideias e lista de planos)", "Session preparation (ideas and shot list)"], ["Captação de fotografias e vídeos no local", "On-location photo and video production"], ["Seleção, edição e correção de cor das imagens e vídeos", "Image and video selection, editing and colour correction"], ["Cortes, legendas, música e transições para vídeo", "Video cuts, captions, music and transitions"], ["Formatos adaptados a cada rede social", "Formats adapted to each social platform"], R],
    { pt: "Prazo definido conforme a captação e o volume de edição", en: "Timing agreed according to the shoot and editing volume" },
    { pt: "Orçamento para captação e edição em conjunto", en: "Quote for combined production and editing" },
  ),
  "Planos Estratégicos": s(
    { pt: "Um plano claro para as tuas redes sociais: o que comunicar, a quem, com que tom e com que frequência, ligado aos teus objetivos de negócio.", en: "A clear plan for your social media: what to say, to whom, in what tone and how often, tied to your business goals." },
    [["Análise da presença atual e da concorrência", "Analysis of current presence and competitors"], ["Definição de público-alvo, tom de voz e pilares de conteúdo", "Target audience, tone of voice and content pillars"], ["Calendário editorial do primeiro mês", "First-month editorial calendar"], ["Recomendações de formatos e frequência", "Format and frequency recommendations"], ["Documento final em PDF e reunião de apresentação", "Final PDF and presentation meeting"]],
    { pt: "1 a 2 semanas", en: "1 to 2 weeks" },
    { pt: "A partir de 250€", en: "From €250" },
  ),
  "Gestão de Redes": s(
    { pt: "Cuido das tuas redes sociais do início ao fim, para que possas concentrar-te no teu negócio e manter uma presença consistente e profissional.", en: "I look after your social media end to end, so you can focus on your business while keeping a consistent, professional presence." },
    [["Planeamento mensal de conteúdos", "Monthly content planning"], ["Criação de design e legendas", "Design and caption creation"], ["Publicação e agendamento", "Publishing and scheduling"], ["Interação e moderação (comentários e mensagens), se acordado", "Engagement and moderation (comments and messages), if agreed"], ["Relatório mensal de resultados", "Monthly results report"]],
    { pt: "Arranque em 1 a 2 semanas; serviço contínuo mensal", en: "Starts in 1 to 2 weeks; ongoing monthly service" },
    { pt: "A partir de 300€/mês (1 rede social, cerca de 12 publicações)", en: "From €300/month (1 platform, around 12 posts)" },
  ),
  "Design de Posts": s(
    { pt: "Design de publicações para Instagram, Facebook e LinkedIn com identidade coerente, que se reconhece à primeira vista.", en: "Post design for Instagram, Facebook and LinkedIn with a consistent identity that's recognisable at first glance." },
    [["Templates personalizados com a tua identidade", "Custom templates with your identity"], ["Design de posts, carrosséis e stories", "Posts, carousels and stories"], ["Ficheiros finais prontos a publicar", "Final files ready to post"], R],
    { pt: "2 a 4 dias úteis por pack", en: "2 to 4 working days per pack" },
    { pt: "A partir de 12€ por post (pack de 8 posts a partir de 90€)", en: "From €12 per post (pack of 8 posts from €90)" },
  ),
  Desenho: s(
    { pt: "Retratos e desenhos feitos à mão, em grafite ou outras técnicas, por encomenda. Ideais para oferecer ou decorar.", en: "Hand-made portraits and drawings in graphite or other techniques, made to order. Ideal as gifts or decoration." },
    [["Desenho original em papel de qualidade", "Original drawing on quality paper"], ["Digitalização do original (opcional)", "Scan of the original (optional)"], ["Embalagem para oferta (opcional)", "Gift packaging (optional)"]],
    { pt: "1 a 3 semanas, conforme o tamanho e a complexidade", en: "1 to 3 weeks, depending on size and complexity" },
    { pt: "A partir de 40€ (retrato em grafite A5)", en: "From €40 (A5 graphite portrait)" },
  ),
  "Ilustração": s(
    { pt: "Ilustrações originais para marcas, editorial, redes sociais ou projetos pessoais, com um estilo próprio.", en: "Original illustrations for brands, editorial, social media or personal projects, with a distinctive style." },
    [["Esboços para aprovação", "Sketches for approval"], ["Ilustração final em formato digital", "Final digital illustration"], ["Direitos de utilização acordados", "Agreed usage rights"], R],
    { pt: "1 a 3 semanas", en: "1 to 3 weeks" },
    { pt: "A partir de 80€", en: "From €80" },
  ),
  "Cerâmica": s(
    { pt: "Peças em cerâmica feitas à mão, únicas ou em pequenas séries, para decoração, oferta ou brindes personalizados.", en: "Hand-made ceramic pieces, one-off or in small series, for decoration, gifts or custom giveaways." },
    [["Peça criada à mão e personalizada", "Hand-made, personalised piece"], ["Embalagem cuidada", "Careful packaging"], ["Envio ou entrega combinada", "Shipping or arranged delivery"]],
    { pt: "3 a 6 semanas, conforme o processo de secagem e cozedura", en: "3 to 6 weeks, depending on drying and firing" },
    { pt: "A partir de 25€ (por peça)", en: "From €25 (per piece)" },
  ),
};
