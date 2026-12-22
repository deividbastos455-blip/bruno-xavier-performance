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
  pricePosters: [
    { image: "/images/consultoria-online-valores.png", alt: "Tabela de valores da consultoria online Bruno Xavier", title: "Consultoria online", message: "Olá, Bruno! Quero saber mais sobre a consultoria online e os planos." },
    { image: "/images/tabela-valores-presencial.png", alt: "Tabela de valores do personal trainer presencial Bruno Xavier", title: "Personal presencial", message: "Olá, Bruno! Quero saber mais sobre os planos presenciais." }
  ],
  testimonials: [
    {
      image: "/images/depoimento-aluna-1.png",
      alt: "Registro de evolução de uma aluna em dois momentos do treinamento",
      quote: "Minha trajetória com Bruno começou através do olhar atento dele como profissional, que enxergou em mim um potencial que, muitas vezes, nem eu mesma conseguia enxergar. Ele acreditou em mim, confiou na minha capacidade e me incentivou a ir além, mesmo nos dias em que as reclamações eram maiores que a vontade de treinar! 😂\n\nO Bruno é um profissional maravilhoso, dedicado e que realmente se importa com a evolução dos seus alunos. Mesmo com a consultoria online, está sempre presente, acompanhando, orientando, cobrando quando necessário e incentivando a continuar.\n\nCom ele, aprendi que o processo exige constância, paciência e, principalmente, acreditar que somos capazes de chegar mais longe. Sou muito grata por todo incentivo e confiança. Que venham ainda mais conquistas, evolução e muitos treinos pela frente! ❤️💪🏻",
      label: "Aluna / consultoria online"
    },
    {
      image: "/images/depoimento-aluna-2.png",
      alt: "Aluna mostrando sua evolução no acompanhamento de treinamento",
      quote: "Um ótimo profissional, super competente, se preocupa com os alunos durante os exercícios, estimula e auxilia para cada tipo de pessoa e de idade. Super feliz com a evolução de cada dia.",
      label: "Aluna / evolução diária"
    },
    {
      image: "/images/depoimento-aluna-3.png",
      alt: "Aluna sorrindo após uma sessão de treinamento",
      quote: "Amigo, você é um ótimo profissional. Indico de olhos fechados para todo mundo. Você sabe e entende exatamente o que preciso para melhorar meu corpo e, quando estou com alguma dificuldade em algum exercício, você muda para ficar mais prático e fácil para mim. Tenho muito orgulho do profissional que você está se tornando.",
      label: "Aluna / acompanhamento personalizado"
    },
    {
      image: "/images/depoimento-claudia.png",
      alt: "Aluna sorrindo em um depoimento sobre o acompanhamento do Bruno",
      quote: "Falar do Bruno como personal é fácil! Profissional competente, dedicado e sempre atento às necessidades dos alunos. Super recomendo!",
      label: "Claudia Cardoso / aluna"
    },
    {
      image: "/images/depoimento-musculacao.png",
      alt: "Aluna realizando exercício de musculação em uma máquina",
      quote: "Bruno, boa noite!!! Suas aulas são de muita qualidade, você é um profissional de primeira. Minha experiência é a melhor possível, você é muito dedicado no que faz.",
      label: "Aluna / musculação"
    },
    {
      image: "/images/depoimento-qualidade-vida.jpg",
      alt: "Aluna mostrando sua evolução física no acompanhamento",
      quote: "Quero deixar aqui meu agradecimento especial ao personal Bruno, com quem estou fazendo musculação há quatro meses e, desde então, só tenho colhido resultados positivos.\n\nBruno, agradeço imensamente pelo seu profissionalismo, dedicação, atenção e, principalmente, pela consciência e responsabilidade com que conduz cada exercício, respeitando minhas limitações e cuidando de cada detalhe.\n\nMinha condição física exige muito cuidado: tenho seis hérnias na coluna, sendo três na cervical e três na lombar, além de osteoporose na região lombar e condromalácia bilateral em grau avançado.\n\nDiante de tantas limitações, encontrar um profissional que trabalha com conhecimento, responsabilidade e dedicação faz toda a diferença.\n\nHoje posso dizer que ganhei qualidade de vida! As dores nos joelhos desapareceram, minha coluna vem se fortalecendo a cada dia e sinto meu corpo inteiro mais forte e preparado.\n\nMais do que musculação, você está me ajudando a conquistar saúde, confiança, autonomia e bem-estar.\n\nBruno, muito obrigada por acreditar no meu potencial, respeitar meus limites e me conduzir com tanta competência nessa jornada.\n\nMais do que fortalecer músculos, você está me ajudando a fortalecer minha qualidade de vida!\n\nMinha gratidão e reconhecimento pelo excelente profissional que você é! ❤️",
      label: "Aluna / qualidade de vida"
    },
    {
      image: "/images/depoimento-juliana.png",
      alt: "Aluna participando de uma corrida ao ar livre",
      quote: "Bruno, excelente profissional! Educado e muito atencioso em relação à postura e à forma correta de fazer os exercícios. Treino com ele há 3 meses e sinto as melhoras no meu físico e na disposição do dia a dia. Vencer a preguiça e não desistir do processo diário de treino é necessário para um futuro com mais qualidade e saúde.",
      label: "Aluna / evolução e disposição"
    },
    {
      image: "/images/depoimento-aluna-4.png",
      alt: "Aluna sorrindo em um depoimento sobre o acompanhamento personalizado",
      quote: "Olá Bruno, tudo bem? Eu nunca havia treinado com um personal de forma personalizada. Quando tive a oportunidade de ser acompanhada por você, me senti bem tranquila, pois tinha certeza de que estava realizando os exercícios de forma correta, principalmente pelo fato de ter algumas restrições por conta da cirurgia do meu ombro e dores nos joelhos.\n\nMinha experiência durante os treinos foi muito proveitosa. Precisei parar, mas tenho vontade de retornar quando for possível. Você é um excelente profissional, muito dedicado e focado naquilo que faz. Muito obrigada por tudo: ganhei não só um personal, mas um grande amigo! 😘",
      label: "Aluna / acompanhamento personalizado"
    },
    {
      image: "/images/depoimento-aluna-5.png",
      alt: "Aluna celebrando sua evolução após seguir os treinos do Bruno",
      quote: "Brunão, queria agradecer por todo esse tempo de acompanhamento, dedicação e paciência comigo! KKKKK. Nunca vou esquecer daquele treino de quadríceps que você passou e que me deixou tão acabada que eu andei depois e caí!\n\nMas brincadeiras à parte, desde que comecei a seguir seus treinos, minha evolução foi absurda. Meus quadríceps praticamente dobraram de tamanho! Sou muito grata por todo o seu trabalho, por sempre me incentivar a dar o meu melhor e por ser um profissional tão respeitoso, cuidadoso e atencioso.\n\nVocê fez muita diferença na minha evolução e tornou essa caminhada muito mais leve e motivadora. Obrigada por tudo, Bruno! Você é um profissional incrível e merece muito.",
      label: "Aluna / evolução com treino"
    },
    {
      image: "/images/depoimento-aluna-6.png",
      alt: "Aluna treinando em uma máquina com acompanhamento do Bruno",
      quote: "Estou gostando muito das aulas do Bruno. Um profissional dedicado e atento com seus alunos. Observa a postura e o movimento do exercício, corrigindo adequadamente. Meu corpo já está vendo resultados. Parabéns, Bruno, com todo carinho, por atender seus alunos.",
      label: "Aluna / resultados e cuidado"
    }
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
