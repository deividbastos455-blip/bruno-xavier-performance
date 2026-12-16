export type Service = {
  title: string;
  description: string;
  tag: string;
  active: boolean;
};

export type Plan = {
  name: string;
  mode: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export const siteConfig = {
  name: "Bruno Xavier",
  role: "Personal trainer",
  concept: "BX Performance",
  whatsapp: "5512988575454" as string,
  instagram: "https://www.instagram.com/bruno.xpersonal/" as string,
  email: "" as string,
  address: "" as string,
  cref: "" as string,
  location: {
    city: "Taubaté",
    region: "SP",
    country: "Brasil",
    areaServed: "Taubaté e região"
  },
  bio: "Sou Bruno Xavier, Personal Trainer, apaixonado por transformar vidas por meio do exercício físico. Acredito que o treinamento vai muito além da estética: é uma ferramenta poderosa para conquistar saúde, qualidade de vida, confiança e superar limites.",
  aboutParagraphs: [
    "Meu trabalho é baseado em conhecimento técnico, planejamento individualizado e acompanhamento próximo, respeitando a individualidade, os objetivos e as necessidades de cada aluno.",
    "Atuo com foco em emagrecimento, hipertrofia, melhora da performance e saúde musculoesquelética, desenvolvendo estratégias de treinamento que buscam resultados consistentes, seguros e sustentáveis.",
    "Acredito que cada pessoa possui uma história, um objetivo e desafios diferentes. Por isso, meu compromisso é oferecer um acompanhamento que vai além de simplesmente prescrever exercícios: quero ajudar cada aluno a construir uma rotina mais saudável e desenvolver sua melhor versão.",
    "Como cristão, carrego comigo o princípio de que cuidar do corpo também é uma forma de valorizar a vida que Deus nos deu. Minha fé e minha profissão caminham juntas, tendo como base a disciplina, o propósito e a dedicação.",
    "Meu propósito é transformar vidas através do movimento, mostrando que com orientação, constância e determinação, é possível ir muito além do que imaginamos."
  ],
  heroImage: "/images/bruno-xavier.png",
  aboutImage: "/images/bruno-xavier.png",
  trainingGallery: [
    { image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=88", alt: "Pessoa realizando levantamento com barra em uma academia", label: "Força / técnica" },
    { image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=88", alt: "Pessoa treinando com foco e intensidade", label: "Foco / constância" },
    { image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=88", alt: "Ambiente de academia preparado para treinamento", label: "Ambiente / movimento" },
    { image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=88", alt: "Pessoa realizando exercício de força com orientação", label: "Controle / evolução" }
  ],
  services: [
    { title: "Personal trainer presencial", description: "Treinamento individualizado e acompanhamento profissional.", tag: "01", active: true },
    { title: "Consultoria online", description: "Planejamento de treinos e acompanhamento a distância.", tag: "02", active: true },
    { title: "Hipertrofia", description: "Estratégias voltadas ao desenvolvimento muscular.", tag: "03", active: true },
    { title: "Emagrecimento", description: "Treinamento personalizado conforme objetivos e condições individuais.", tag: "04", active: true },
    { title: "Condicionamento físico", description: "Desenvolvimento de resistência, força e capacidade física.", tag: "05", active: true },
    { title: "Performance", description: "Treinamentos direcionados à evolução do desempenho físico.", tag: "06", active: true }
  ] satisfies Service[],
  plans: [
    { name: "BX Online", mode: "Consultoria online", description: "Estrutura e direção para treinar com autonomia, onde estiver.", features: ["Treinamento personalizado", "Orientações de execução", "Acompanhamento remoto", "Ajustes conforme evolução"] },
    { name: "BX Personal", mode: "Treinamento presencial", description: "A presença e a precisão de um plano construído para você.", features: ["Atendimento individualizado", "Orientação profissional", "Planejamento personalizado", "Acompanhamento da evolução"], featured: true },
    { name: "BX Performance", mode: "Acompanhamento personalizado", description: "Estratégia contínua para quem quer subir o nível da performance.", features: ["Estratégia individual", "Planejamento de treinamento", "Monitoramento de progresso", "Ajustes de treinamento"] }
  ] satisfies Plan[],
  faqs: [
    { question: "Como funciona a consultoria online?", answer: "A resposta sobre o fluxo da consultoria será preenchida pelo profissional antes da publicação." },
    { question: "Preciso ter experiência com musculação?", answer: "A resposta sobre nível de experiência e início do acompanhamento será preenchida pelo profissional." },
    { question: "Como funciona o acompanhamento?", answer: "A resposta sobre frequência, canais e ajustes será preenchida pelo profissional." },
    { question: "O treinamento é personalizado?", answer: "Sim. Cada estratégia deve considerar objetivos, rotina, histórico e momento individual — sempre com validação do profissional." },
    { question: "Como contratar um plano?", answer: "Escolha uma modalidade e envie uma mensagem. O profissional confirma disponibilidade e próximos passos." },
    { question: "Quais são as formas de pagamento?", answer: "As condições e formas de pagamento serão informadas diretamente pelo profissional." }
  ],
  seo: {
    title: "Bruno Xavier | Personal Trainer",
    description: "Personal trainer em Taubaté, SP. Treinamento inteligente, acompanhamento personalizado e evolução construída com estratégia, disciplina e constância.",
    keywords: ["personal trainer em Taubaté", "personal trainer Taubaté SP", "treino personalizado Taubaté", "consultoria online de treino", "hipertrofia Taubaté", "emagrecimento Taubaté"]
  }
} as const;

export const enabledServices = siteConfig.services.filter((service) => service.active);

export function whatsappLink(message: string) {
  if (!siteConfig.whatsapp) return "#contato";
  return `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
