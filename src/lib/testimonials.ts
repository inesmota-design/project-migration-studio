export const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/in%C3%AAsmotadesign/details/recommendations/";

type LocalizedText = { pt: string; en: string };

export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  photo?: string;
  role: LocalizedText;
  quote: LocalizedText;
  linkedin?: string;
  profile?: string;
  letter?: LocalizedText;
};

export const testimonials: Testimonial[] = [
  {
    id: "fabio-gomes",
    name: "Fábio Gomes",
    initials: "FG",
    photo: "/assets/testimonials/fabio-gomes.webp",
    role: {
      pt: "Head of Marketing · FI Group Portugal",
      en: "Head of Marketing · FI Group Portugal",
    },
    quote: {
      pt: "A Inês distingue-se pela sua criatividade, versatilidade e capacidade de transformar ideias em soluções visuais de elevada qualidade. É uma profissional responsável, atenta ao detalhe e com uma enorme vontade de evoluir.\n\nAlém disso, a Inês possui uma notável experiência e habilidades em Design Gráfico, que foram cruciais para o sucesso dos seus projetos. Uma das diversas contribuições que a Inês nos trouxe, foi a criação de um plano estratégico para o nosso Instagram. Com a sua experiência em gestão de redes sociais, ela estabeleceu uma estratégia que não apenas aumentou a visibilidade da nossa empresa, mas também envolveu a nossa audiência de maneira mais eficaz.",
      en: "Inês stands out for her creativity, versatility and ability to transform ideas into high-quality visual solutions. She is a responsible professional, attentive to detail and highly motivated to keep evolving.\n\nIn addition, Inês has remarkable experience and skills in Graphic Design, which were crucial to the success of her projects. One of Inês's many contributions to us was the creation of a strategic plan for our Instagram. Drawing on her experience in social media management, she established a strategy that not only increased our company's visibility but also engaged our audience more effectively.",
    },
    letter: {
      pt: "/assets/carta-recomendacao-fabio-gomes.pdf",
      en: "/assets/carta-recomendacao-fabio-gomes.pdf",
    },
  },
  {
    id: "ines-cristina-silva",
    name: "Inês Cristina Silva",
    initials: "IS",
    photo: "/assets/testimonials/ines-cristina-silva.webp",
    role: {
      pt: "Marketing Consultant · FI Group Portugal",
      en: "Marketing Consultant · FI Group Portugal",
    },
    quote: {
      pt: "Foi um privilégio trabalhar com a Inês durante os últimos 9 meses. A sua paixão pelo design é evidente em cada projeto que abraça. Além do talento, a sua energia contagiante é um verdadeiro impulso para qualquer equipa com quem colabore.\n\nDestaco a sua dedicação, criatividade e capacidade de tornar cada desafio numa oportunidade 👏🏻",
      en: "It has been a privilege to work with Inês over the last 9 months. Her passion for design is evident in every project she takes on. Beyond her talent, her contagious energy is a real boost for any team she collaborates with.\n\nI highlight her dedication, creativity and ability to turn every challenge into an opportunity 👏🏻",
    },
    linkedin: LINKEDIN_RECOMMENDATIONS,
    profile: "https://www.linkedin.com/in/inescristinasilva/",
  },
  {
    id: "sergio-ferreira",
    name: "Sérgio Ferreira",
    initials: "SF",
    photo: "/assets/testimonials/sergio-ferreira.webp",
    role: {
      pt: "SEO Specialist · Clever Advertising",
      en: "SEO Specialist · Clever Advertising",
    },
    quote: {
      pt: "Trabalhar com a Inês em vários projetos tem sido um verdadeiro privilégio. Tem uma criatividade enorme e uma capacidade rara de transformar ideias complexas em peças visuais claras, apelativas e alinhadas com os objetivos de cada projeto.\n\nAlém da qualidade técnica, destaca-se pela postura no dia a dia, sendo extremamente dinâmica, prestável e capaz de resolver qualquer imprevisto com uma energia positiva contagiante.\n\nÉ uma profissional de mão-cheia e faz toda a diferença em qualquer equipa.",
      en: "Working with Inês on several projects has been a real privilege. She has enormous creativity and a rare ability to turn complex ideas into clear, appealing visual pieces that match each project's goals.\n\nBeyond the technical quality, she stands out for the way she shows up day to day: extremely dynamic, always willing to help, and able to solve any unexpected problem with contagious positive energy.\n\nShe is a first-class professional and makes all the difference in any team.",
    },
    linkedin: LINKEDIN_RECOMMENDATIONS,
    profile: "https://www.linkedin.com/in/sergio-ferreira-marketing/",
  },
  {
    id: "rita-coimbra",
    name: "Rita Coimbra",
    initials: "RC",
    photo: "/assets/testimonials/rita-coimbra.webp",
    role: {
      pt: "UXUI Designer & Design Team Leader · Clever Advertising",
      en: "UXUI Designer & Design Team Leader · Clever Advertising",
    },
    quote: {
      pt: "Tenho o prazer de trabalhar com a Inês na Clever Advertising e de acompanhar de perto o seu percurso enquanto sua manager. Ao longo deste tempo, tenho conhecido as suas capacidades, a sua dedicação e a sua vontade constante de desenvolver novas competências.\n\nA Inês encara novos desafios com abertura e tem um enorme potencial para continuar a crescer profissionalmente. Estou certa de que será uma mais-valia para qualquer equipa com que trabalhe 🚀",
      en: "I have the pleasure of working with Inês at Clever Advertising and of closely following her journey as her manager. Throughout this time, I have come to know her abilities, her dedication and her constant willingness to develop new skills.\n\nInês embraces new challenges with openness and has enormous potential to continue growing professionally. I am confident that she will be a valuable asset to any team she works with 🚀",
    },
    linkedin: LINKEDIN_RECOMMENDATIONS,
    profile: "https://www.linkedin.com/in/ritamcoimbra/",
    letter: {
      pt: "/assets/carta-recomendacao-rita-coimbra-pt.pdf",
      en: "/assets/carta-recomendacao-rita-coimbra-en.pdf",
    },
  },
];

export function splitTestimonialQuote(quote: string) {
  const [excerpt = quote, ...remainingParagraphs] = quote.split("\n\n");
  return { excerpt, remainder: remainingParagraphs.join("\n\n") };
}
