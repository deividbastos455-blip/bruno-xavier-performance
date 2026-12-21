"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Instagram, Menu, MessageCircle, MoveUpRight, Play, X } from "lucide-react";
import Image from "next/image";
import { enabledServices, siteConfig, whatsappLink } from "@/src/config/site-config";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  ["Início", "inicio"],
  ["Sobre mim", "sobre"],
  ["Metodologia", "metodologia"],
  ["Serviços", "servicos"],
  ["Resultados", "resultados"],
  ["Depoimentos", "depoimentos"],
  ["Planos", "valores"],
  ["Contato", "contato"]
] as const;

function LogoMark({ light = false }: { light?: boolean }) {
  return <span className={`logo-mark ${light ? "logo-mark--light" : ""}`} aria-label="BX">BX</span>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>;
}

function TrainingGallery() {
  return <section className="training-gallery section-light section-pad" aria-labelledby="training-gallery-title">
    <div className="section-kicker"><span>02</span><span>Treino em movimento</span></div>
    <div className="training-gallery-head"><h2 id="training-gallery-title">Técnica,<br /><span>foco e constância.</span></h2><p>Treinar bem é unir intenção e consistência. Cada sessão é construída para fazer sentido no seu momento.</p></div>
    <div className="training-gallery-grid">{siteConfig.trainingGallery.map((item, index) => <figure className={`training-shot training-shot-${index + 1}`} key={item.image}><div className="training-shot-image" style={{ backgroundImage: `url(${item.image})` }} role="img" aria-label={item.alt} /><figcaption><span>{item.label}</span><strong>BX / performance</strong></figcaption></figure>)}</div>
    <p className="gallery-note">Imagens ilustrativas de treinamento. Depoimentos e resultados de alunos serão publicados somente com autorização.</p>
  </section>;
}

function PricePosters() {
  return <section className="price-posters section-dark section-pad" id="valores" aria-labelledby="price-posters-title">
    <div className="section-kicker section-kicker-light"><span>06</span><span>Planos e valores</span></div>
    <div className="price-posters-head"><div><h2 id="price-posters-title">Escolha o plano<br /><span>ideal para você.</span></h2></div><p>Veja as modalidades e fale com o Bruno para encontrar a melhor opção para o seu objetivo.</p></div>
    <div className="price-posters-grid">{siteConfig.pricePosters.map((poster) => <article className="price-poster" key={poster.image}><img src={poster.image} alt={poster.alt} loading="lazy" /><a className="price-poster-link" href={whatsappLink(poster.message)} target="_blank" rel="noreferrer">Consultar {poster.title} <ArrowUpRight size={17} /></a></article>)}</div>
  </section>;
}

function Testimonials() {
  return <section className="testimonials section-light section-pad" id="depoimentos" aria-labelledby="testimonials-title">
    <div className="section-kicker"><span>07</span><span>Depoimentos de alunos</span></div>
    <div className="testimonials-head"><div><h2 id="testimonials-title">Evolução que<br /><span>também se sente.</span></h2></div><p>O acompanhamento é feito de perto, com estratégia, incentivo e respeito pelo processo de cada aluno.</p></div>
    <div className="testimonials-grid">{siteConfig.testimonials.map((testimonial, index) => <article className={`testimonial-card testimonial-card-${index + 1}`} key={testimonial.label}><div className="testimonial-photo-wrap"><Image className="testimonial-photo" src={testimonial.image} alt={testimonial.alt} fill sizes="(max-width: 540px) 100vw, (max-width: 900px) 100vw, 45vw" quality={90} /></div><div className="testimonial-copy"><span className="testimonial-label">{testimonial.label}</span><blockquote>{testimonial.quote}</blockquote><a className="testimonial-link" href={whatsappLink("Olá, Bruno! Quero conhecer o acompanhamento personalizado.")} target="_blank" rel="noreferrer">Quero viver minha evolução <ArrowUpRight size={16} /></a></div></article>)}</div>
  </section>;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = gsap.context(() => {
      const intro = gsap.timeline({ onComplete: () => setLoading(false) });
      if (reduced) {
        intro.set(".preloader", { autoAlpha: 0 }).call(() => setLoading(false));
        return;
      }
      intro.to(".preloader-line", { scaleX: 1, duration: 0.8, ease: "power3.inOut" })
        .to(".preloader-word", { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=.15")
        .to(".preloader", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power4.inOut" }, "-=.05");
    }, root);

    const lenis = reduced ? null : new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const rafLoop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(rafLoop);
    };
    raf = requestAnimationFrame(rafLoop);
    if (lenis) lenis.on("scroll", ScrollTrigger.update);

    const cleanup = gsap.context(() => {
      if (!reduced) {
        gsap.from(".hero-copy > *", { y: 32, opacity: 0, duration: 1, stagger: 0.09, delay: 1.3, ease: "power3.out" });
        gsap.from(".hero-image", { clipPath: "inset(100% 0 0 0)", scale: 1.12, duration: 1.5, delay: 1.05, ease: "power4.inOut" });
        gsap.to(".hero-bx", { y: -80, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
        gsap.to(".hero-image", { y: 100, scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
        gsap.from(".reveal", { y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".reveal-group", start: "top 78%", once: true } });
        gsap.from(".service-card", { y: 60, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".service-grid", start: "top 80%", once: true } });
        gsap.from(".method-step", { x: 60, opacity: 0, duration: 0.75, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".method-list", start: "top 76%", once: true } });
        gsap.to(".method-progress", { height: "100%", ease: "none", scrollTrigger: { trigger: ".methodology", start: "top 35%", end: "bottom 65%", scrub: true } });
        gsap.from(".plan-card", { y: 60, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".plans-grid", start: "top 80%", once: true } });
        gsap.from(".result-empty", { scale: 0.94, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".results", start: "top 78%", once: true } });
      }
    }, root);

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      loader.revert();
      cleanup.revert();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const handlers: Array<() => void> = [];
    items.forEach((item) => {
      const move = (event: MouseEvent) => {
        const rect = item.getBoundingClientRect();
        gsap.to(item, { x: (event.clientX - rect.left - rect.width / 2) * 0.18, y: (event.clientY - rect.top - rect.height / 2) * 0.18, duration: 0.3, ease: "power2.out" });
      };
      const leave = () => gsap.to(item, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.35)" });
      item.addEventListener("mousemove", move);
      item.addEventListener("mouseleave", leave);
      handlers.push(() => { item.removeEventListener("mousemove", move); item.removeEventListener("mouseleave", leave); });
    });
    return () => handlers.forEach((cleanup) => cleanup());
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = (message: string) => {
    if (!siteConfig.whatsapp) {
      scrollTo("contato");
      return;
    }
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("goal") || !data.get("mode")) {
      setFormMessage("Selecione seu objetivo e a modalidade para continuar.");
      return;
    }
    const text = `Olá, Bruno! Meu nome é ${data.get("name")}. Meu WhatsApp é ${data.get("phone")}. Quero saber mais sobre ${data.get("goal")} na modalidade ${data.get("mode")}. ${data.get("message") || ""}`;
    if (siteConfig.whatsapp) window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    else setFormMessage("O WhatsApp ainda não foi configurado. Adicione o número em src/config/site-config.ts.");
  };

  return (
    <div ref={root} className="site-shell">
      {loading && <div className="preloader" aria-hidden="true"><div className="preloader-inner"><LogoMark light /><div className="preloader-word"><span>BRUNO XAVIER</span><span>PERSONAL TRAINER</span></div><div className="preloader-line" /></div><span className="preloader-index">00 / 01</span></div>}
      <div className="scroll-progress" style={{ transform: `scaleY(${progress})` }} aria-hidden="true" />
      <a className="whatsapp-float magnetic" data-magnetic href={whatsappLink("Olá, Bruno! Quero saber mais sobre os treinamentos.")} target="_blank" rel="noreferrer" aria-label="Falar com Bruno Xavier pelo WhatsApp"><MessageCircle size={22} /><span>Fale comigo</span></a>

      <header className={`site-header ${menuOpen ? "is-open" : ""}`}>
        <button className="brand" onClick={() => scrollTo("inicio")} aria-label="Voltar ao início"><LogoMark /><span>BRUNO<br /><em>XAVIER</em></span></button>
        <nav className="desktop-nav" aria-label="Navegação principal">{navItems.map(([label, id]) => <button key={id} onClick={() => id === "contato" ? openWhatsApp("Olá, Bruno! Quero entrar em contato e saber mais sobre os treinamentos.") : scrollTo(id)}>{label}</button>)}</nav>
        <button className="header-cta magnetic" data-magnetic onClick={() => openWhatsApp("Olá, Bruno! Quero treinar e gostaria de saber mais sobre os planos.")}>Quero treinar <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X /> : <Menu />}</button>
        <div className="mobile-nav">{navItems.map(([label, id]) => <button key={id} onClick={() => id === "contato" ? openWhatsApp("Olá, Bruno! Quero entrar em contato e saber mais sobre os treinamentos.") : scrollTo(id)}>{label}<ArrowUpRight size={16} /></button>)}</div>
      </header>

      <main>
        <section className="hero section-dark" id="inicio">
          <div className="hero-grid" />
          <div className="hero-bx" aria-hidden="true">BX</div>
          <div className="hero-copy section-pad">
            <Eyebrow>Treinamento inteligente / 2025</Eyebrow>
            <h1><span>Supere</span><span>seus</span><span className="accent">limites.</span></h1>
            <p className="hero-description">Personal trainer em Taubaté, SP. Treinamento inteligente, acompanhamento personalizado e evolução construída com estratégia, disciplina e constância.</p>
            <div className="hero-actions"><button className="button button-primary magnetic" data-magnetic onClick={() => openWhatsApp("Olá, Bruno! Quero começar meu treinamento e gostaria de saber mais.")}>Quero começar <ArrowUpRight size={18} /></button><button className="text-link" onClick={() => scrollTo("metodologia")}>Conheça minha metodologia <ArrowDown size={17} /></button></div>
          </div>
          <div className="hero-visual"><div className="hero-visual-label"><span>01</span><span>BX / performance</span></div><div className="hero-image-wrap"><div className="hero-image" style={{ backgroundImage: `url(${siteConfig.heroImage})` }} role="img" aria-label="Bruno Xavier, personal trainer" /><div className="hero-image-note">Bruno Xavier<br />BX Performance</div></div><div className="hero-line hero-line-one" /><div className="hero-line hero-line-two" /></div>
          <div className="hero-footer"><span>São Paulo, BR</span><span className="scroll-cue"><span className="scroll-cue-line" /> Scroll para explorar</span></div>
        </section>

        <TrainingGallery />

        <PricePosters />

        <Testimonials />

        <div className="marquee" aria-label="Disciplina, foco, performance, evolução e constância"><div className="marquee-track"><span>Disciplina</span><i>✦</i><strong>Foco</strong><i>✦</i><span>Performance</span><i>✦</i><strong>Evolução</strong><i>✦</i><span>Constância</span><i>✦</i><span>Disciplina</span><i>✦</i><strong>Foco</strong><i>✦</i></div></div>

        <section className="about section-light section-pad" id="sobre">
          <div className="section-kicker"><span>02</span><span>Sobre Bruno Xavier</span></div>
          <div className="about-layout reveal-group">
            <div className="about-heading reveal"><Eyebrow>O treino é o meio</Eyebrow><h2>Mais do que treinar.<br /><span>Evoluir.</span></h2></div>
            <div className="about-body reveal"><p className="lead">{siteConfig.bio}</p>{siteConfig.aboutParagraphs.map((paragraph) => <p className="muted" key={paragraph}>{paragraph}</p>)}<button className="circle-link" onClick={() => scrollTo("metodologia")} aria-label="Conheça a metodologia"><ArrowDown size={20} /></button></div>
            <div className="about-photo reveal"><div className="about-image" style={{ backgroundImage: `url(${siteConfig.aboutImage})` }} role="img" aria-label="Bruno Xavier em retrato" /><span className="photo-caption">BX / movimento<br />Bruno Xavier</span></div>
            <div className="about-aside reveal"><LogoMark /><div className="aside-rule" /><p>O corpo muda quando a intenção encontra consistência.</p><span className="aside-index">02—04</span></div>
          </div>
        </section>

        <section className="services section-dark section-pad" id="servicos">
          <div className="services-head"><div><div className="section-kicker section-kicker-light"><span>03</span><span>Como posso ajudar</span></div><h2>O treinamento certo<br /><span>para o seu objetivo.</span></h2></div><p>Uma abordagem precisa para diferentes momentos, metas e níveis de experiência.</p></div>
          <div className="service-grid">{enabledServices.map((service) => <article className="service-card" key={service.tag}><div className="service-top"><span className="service-number">{service.tag}</span><ArrowUpRight size={20} /></div><div><h3>{service.title}</h3><p>{service.description}</p></div><span className="service-hover-line" /></article>)}</div>
        </section>

        <section className="methodology section-blue section-pad" id="metodologia">
          <div className="method-top"><div className="section-kicker"><span>04</span><span>Método BX</span></div><p>Estratégia para evoluir.</p></div>
          <div className="method-layout"><div className="method-sticky"><h2>Método BX<br /><span>em movimento.</span></h2><p>Do primeiro diagnóstico ao ajuste fino, seu processo tem direção.</p><div className="method-rail"><span className="method-progress" /></div></div><div className="method-list">{[{ n: "01", title: "Avaliação", text: "Conhecer seus objetivos, necessidades e condições individuais." }, { n: "02", title: "Planejamento", text: "Desenvolver uma estratégia de treinamento personalizada." }, { n: "03", title: "Execução", text: "Realizar os treinamentos com orientação e acompanhamento." }, { n: "04", title: "Evolução", text: "Monitorar o progresso e ajustar o planejamento." }].map((step) => <article className="method-step" key={step.n}><span>{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight size={18} /></article>)}</div></div>
        </section>

        <section className="results section-light section-pad" id="resultados"><div className="section-kicker"><span>05</span><span>Resultados e transformações</span></div><div className="results-head"><h2>Evolução que<br /><span>vai além da estética.</span></h2><p>Resultados reais merecem histórias reais. Esta área será ativada quando as imagens e depoimentos forem autorizados e cadastrados.</p></div><div className="result-empty"><div className="result-cross result-cross-one" /><div className="result-cross result-cross-two" /><LogoMark /><span>Galeria em construção</span><small>Materiais reais do Bruno Xavier entram aqui.</small></div></section>

        <section className="plans section-dark section-pad" id="planos"><div className="section-kicker section-kicker-light"><span>06</span><span>Escolha seu próximo nível</span></div><div className="plans-head"><h2>Escolha seu<br /><span>próximo nível.</span></h2><p>Planos flexíveis, sem preço inventado. Converse para encontrar a melhor modalidade.</p></div><div className="plans-grid">{siteConfig.plans.map((plan) => <article className={`plan-card ${plan.featured ? "featured" : ""}`} key={plan.name}>{plan.featured && <div className="plan-badge">Mais escolhido</div>}<div className="plan-head"><span>{plan.mode}</span><h3>{plan.name}</h3></div><p>{plan.description}</p><ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><a className="plan-link" href={whatsappLink(`Olá, Bruno! Quero consultar o plano ${plan.name}.`)} onClick={(event) => { if (!siteConfig.whatsapp) { event.preventDefault(); scrollTo("contato"); } }}>Consultar pelo WhatsApp <ArrowUpRight size={17} /></a></article>)}</div></section>

        <section className="faq section-light section-pad"><div className="faq-layout"><div><div className="section-kicker"><span>07</span><span>Respostas rápidas</span></div><h2>Antes de<br /><span>começar.</span></h2></div><div className="faq-list">{siteConfig.faqs.map((faq, index) => <div className={`faq-item ${activeFaq === index ? "active" : ""}`} key={faq.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq.question}</span><ChevronDown size={18} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div></div></section>

        <section className="contact section-blue section-pad" id="contato"><div className="contact-glow" /><div className="contact-bx" aria-hidden="true">BX</div><div className="section-kicker"><span>08</span><span>Primeiro passo</span></div><div className="contact-layout"><div><h2>O seu próximo<br /><span>nível começa agora.</span></h2><p>Dê o primeiro passo em direção aos seus objetivos.</p></div><form className="contact-form" onSubmit={handleSubmit}><label>Seu nome<input name="name" required placeholder="Como podemos te chamar?" /></label><label>WhatsApp<input name="phone" required placeholder="(00) 00000-0000" /></label><label>Seu objetivo<select name="goal" defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Ganhar massa muscular</option><option>Emagrecer</option><option>Melhorar condicionamento</option><option>Desenvolver performance</option><option>Outro objetivo</option></select></label><label>Modalidade<select name="mode" defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Personal presencial</option><option>Consultoria online</option><option>Ainda não sei</option></select></label><label className="wide">Mensagem <textarea name="message" placeholder="Conte um pouco sobre o seu momento (opcional)" rows={3} /></label><button className="button button-dark magnetic" data-magnetic type="submit">Quero treinar com Bruno Xavier <ArrowUpRight size={18} /></button>{formMessage && <p className="form-note" role="status">{formMessage}</p>}</form></div></section>
      </main>

      <footer className="site-footer section-dark"><div className="footer-top"><button className="brand brand-footer" onClick={() => scrollTo("inicio")}><LogoMark light /><span>BRUNO<br /><em>XAVIER</em></span></button><div className="footer-statement">Treine com intenção.<br /><span>Evolua com direção.</span></div><div className="footer-social">{siteConfig.instagram ? <a href={siteConfig.instagram}>Instagram <Instagram size={16} /></a> : <span>Instagram em breve <Instagram size={16} /></span>}{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <span>Contato em breve</span>}</div></div><div className="footer-bottom"><span>© 2025 Bruno Xavier. Todos os direitos reservados.</span><span>BX Performance / Desenvolvido por DBTECNOLOGIA</span><button onClick={() => scrollTo("inicio")} aria-label="Voltar ao topo"><ArrowUpRight size={16} /></button></div></footer>
    </div>
  );
}
