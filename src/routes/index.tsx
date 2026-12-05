import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Heart,
  Flower2,
  Gem,
  Hand,
  Wand2,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
} from "lucide-react";

import { PetalField } from "@/components/PetalField";
import logoUrl from "@/assets/cortado.png";
const logoAsset = { url: logoUrl };
import marbleAsset from "@/assets/marble-bg.jpg";
import portraitAsset from "@/assets/simone-portrait.jpeg";
import result2 from "@/assets/result-2.jpg";
import result3 from "@/assets/result-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Simone Dias — Estética Personalizada | Beleza com sofisticação" },
      {
        name: "description",
        content:
          "Tratamentos estéticos personalizados com Simone Dias. Cuidados faciais, corporais e protocolos exclusivos em um espaço reservado e acolhedor.",
      },
      { property: "og:title", content: "Simone Dias — Estética Personalizada" },
      {
        property: "og:description",
        content: "Estética sofisticada e personalizada. Agende sua consulta.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: logoAsset.url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const WHATSAPP = "5515997380325"; // +55 (15) 99738-0325
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Star() {
  return <span className="text-rose-gold mx-2 text-sm">✦</span>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#resultados", label: "Resultados" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-pearl/90 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img
            src={logoAsset.url}
            alt="Simone Dias"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-wider uppercase text-foreground/80 hover:text-rose-gold-deep transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink("Olá Simone, gostaria de agendar uma consulta.")}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-gradient-rose text-pearl text-xs uppercase tracking-widest shadow-soft hover:shadow-rose transition-all"
          >
            Agendar
          </a>
        </nav>
        <button
          aria-label="Menu"
          className="md:hidden p-2 text-rose-gold-deep"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-0.5 bg-current mb-1.5" />
          <div className="w-6 h-0.5 bg-current mb-1.5" />
          <div className="w-4 h-0.5 bg-current ml-auto" />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-pearl/95 backdrop-blur-md border-t border-rose-gold-soft/30">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-wider text-foreground/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink("Olá Simone, gostaria de agendar uma consulta.")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 px-5 py-3 rounded-full bg-gradient-rose text-pearl text-xs uppercase tracking-widest text-center"
            >
              Agendar consulta
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(253,246,243,0.6), rgba(245,232,228,0.9)), url(${marbleAsset})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* pétalas em ouro rosé (Three.js) */}
      <PetalField className="absolute inset-0 -z-[5]" />
      {/* decorative corner ornament */}
      <div className="absolute bottom-20 right-12 hidden lg:block opacity-40 text-rose-gold text-5xl font-script select-none">✦</div>

      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <p className="divider-rose text-xs tracking-[0.2em] sm:tracking-[0.4em] uppercase mb-8">
          Estética Personalizada
        </p>
        <img
          src={logoAsset.url}
          alt="Simone Dias — Estética Personalizada"
          className="mx-auto w-full max-w-2xl drop-shadow-[0_6px_24px_rgba(181,113,79,0.25)]"
        />
        <p className="mt-10 text-lg md:text-xl text-foreground/75 font-light italic max-w-2xl mx-auto leading-relaxed">
          Beleza cuidada com sensibilidade. Protocolos exclusivos pensados para
          revelar a sua melhor versão — com sofisticação, ciência e carinho.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={waLink("Olá Simone, gostaria de agendar minha consulta.")}
            target="_blank"
            rel="noreferrer"
            className="px-9 py-4 rounded-full bg-gradient-rose text-pearl uppercase text-xs tracking-[0.25em] shadow-rose hover:scale-[1.02] transition-transform"
          >
            Agende sua consulta
          </a>
          <a
            href="#servicos"
            className="px-9 py-4 rounded-full border border-rose-gold/60 text-rose-gold-deep uppercase text-xs tracking-[0.25em] hover:bg-rose-gold/10 transition-colors"
          >
            Conheça os tratamentos
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="py-28 bg-pearl">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div className="reveal relative">
          <div className="absolute -inset-4 bg-gradient-rose rounded-3xl opacity-20 blur-2xl" />
          <img
            src={portraitAsset}
            alt="Simone Dias, esteticista"
            loading="lazy"
            width={1122}
            height={1402}
            className="relative rounded-3xl shadow-rose object-cover w-full aspect-[4/5]"
          />
        </div>
        <div className="reveal">
          <p className="divider-rose text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6">
            Sobre
          </p>
          <h2 className="font-script text-5xl md:text-6xl text-rose-gold-gradient leading-[1.3] pb-3 mb-4">
            Simone Dias
          </h2>
          <h3 className="font-serif italic text-2xl text-foreground/70 mb-8">
            Estética que escuta a sua história
          </h3>
          <p className="text-foreground/80 leading-relaxed mb-5">
            Dedicada à estética, Simone une técnica apurada
            e olhar acolhedor para criar protocolos verdadeiramente personalizados.
            Cada cliente é única — e cada cuidado também precisa ser.
          </p>
          <p className="text-foreground/80 leading-relaxed mb-8">
            Os atendimentos acontecem em um espaço reservado e intimista,
            preparado com carinho para que você se sinta em casa: privacidade,
            tranquilidade e toda a atenção voltada só para você — no seu tempo,
            respeitando suas escolhas e a beleza que já existe em você.
          </p>
          <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-rose-gold-soft/40 pt-8">
            {[
              { icon: Heart, l: "Atendimento individual" },
              { icon: CalendarCheck, l: "Com hora marcada" },
              { icon: Sparkles, l: "100% personalizado" },
            ].map((s) => (
              <div key={s.l}>
                <s.icon
                  className="w-7 h-7 text-rose-gold-deep"
                  strokeWidth={1.5}
                />
                <div className="text-xs uppercase tracking-wide sm:tracking-wider text-foreground/60 mt-3 leading-snug">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: Flower2,
    title: "Limpeza de Pele Profunda",
    desc: "Higienização cuidadosa com extração, esfoliação e máscara calmante para uma pele renovada.",
  },
  {
    icon: Sparkles,
    title: "Peeling & Renovação",
    desc: "Protocolos químicos e de microagulhamento para uniformizar tom, textura e luminosidade.",
  },
  {
    icon: Gem,
    title: "Radiofrequência Facial",
    desc: "Firmeza e contorno com tecnologia de ponta, estimulando colágeno de forma natural.",
  },
  {
    icon: Hand,
    title: "Massagem Modeladora",
    desc: "Drenagem e modelagem corporal para definir silhueta e promover bem-estar.",
  },
  {
    icon: Wand2,
    title: "Design de Sobrancelhas",
    desc: "Mapeamento personalizado que harmoniza o olhar e valoriza seus traços.",
  },
  {
    icon: Heart,
    title: "Pós-operatório Estético",
    desc: "Acompanhamento delicado e técnico para uma recuperação confortável e segura.",
  },
];

function Services() {
  return (
    <section
      id="servicos"
      className="py-28 relative"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(245,232,228,0.95), rgba(253,246,243,0.95)), url(${marbleAsset})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="divider-rose text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6">
            Tratamentos
          </p>
          <h2 className="font-script text-5xl md:text-6xl text-rose-gold-gradient leading-[1.3] pb-3 mb-4">
            Cuidados Exclusivos
          </h2>
          <p className="max-w-xl mx-auto text-foreground/70 italic">
            Cada protocolo é desenhado a partir de uma avaliação atenta — para
            entregar resultado real, no seu ritmo.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal group bg-pearl/90 backdrop-blur-sm rounded-3xl p-8 border border-rose-gold-soft/30 shadow-soft hover:shadow-rose hover:-translate-y-1 transition-all duration-500"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-rose flex items-center justify-center mb-6 shadow-soft">
                <s.icon className="w-6 h-6 text-pearl" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-3">
                {s.title}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                {s.desc}
              </p>
              <a
                href={waLink(`Olá Simone, tenho interesse em: ${s.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-xs uppercase tracking-widest text-rose-gold-deep group-hover:gap-3 transition-all"
              >
                Saber mais <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const items = [
    // Foto real do espaço ainda vai ser enviada — até lá mostra "Em breve"
    { img: null, label: "Ambiente acolhedor" },
    { img: result2, label: "Cuidados de alta performance" },
    { img: result3, label: "Resultados que iluminam" },
  ];
  return (
    <section id="resultados" className="py-28 bg-pearl">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="divider-rose text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6">
            Portfólio
          </p>
          <h2 className="font-script text-5xl md:text-6xl text-rose-gold-gradient leading-[1.3] pb-3 mb-4">
            Resultados
          </h2>
          <p className="max-w-xl mx-auto text-foreground/70 italic">
            Pequenos gestos de cuidado que florescem em grandes transformações.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <figure
              key={i}
              className="reveal group relative overflow-hidden rounded-3xl shadow-soft hover:shadow-rose transition-shadow"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {it.img ? (
                <img
                  src={it.img}
                  alt={it.label}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
                />
              ) : (
                <div className="w-full aspect-square bg-gradient-blush border border-rose-gold-soft/40 rounded-3xl grid place-items-center text-center px-8">
                  <div>
                    <img
                      src={`${import.meta.env.BASE_URL}favicon.png`}
                      alt=""
                      aria-hidden="true"
                      className="w-24 h-24 mx-auto mb-6 opacity-80"
                    />
                    <p className="font-script text-4xl text-rose-gold-gradient leading-[1.4]">
                      Em breve
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-foreground/55">
                      Fotos do nosso espaço
                    </p>
                  </div>
                </div>
              )}
              {it.img && (
                <figcaption className="absolute inset-x-0 bottom-0 pt-12 pb-5 px-5 bg-gradient-to-t from-[#5c3328]/85 via-[#5c3328]/45 to-transparent text-pearl font-serif italic text-lg drop-shadow-md">
                  {it.label}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Marina C.",
    text: "Saio de cada atendimento com a Simone outra mulher. Cuidado, técnica e leveza — tudo no lugar certo.",
  },
  {
    name: "Beatriz L.",
    text: "Pele renovada e autoestima nas alturas. Cada protocolo é pensado com tanto carinho.",
  },
  {
    name: "Renata M.",
    text: "Ambiente lindo, atendimento impecável e resultados que se enxergam logo nas primeiras sessões.",
  },
  {
    name: "Camila A.",
    text: "A Simone é referência. Indico de olhos fechados para quem busca estética de verdade.",
  },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = setInterval(
      () => setIdx((i) => (i + 1) % testimonials.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);
  return (
    <section
      id="depoimentos"
      className="py-28 relative"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(240,220,214,0.92), rgba(245,232,228,0.92)), url(${marbleAsset})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="reveal">
          <p className="divider-rose text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6">
            Quem viveu, conta
          </p>
          <h2 className="font-script text-5xl md:text-6xl text-rose-gold-gradient leading-[1.3] pb-3 mb-12">
            Depoimentos
          </h2>
        </div>

        <div className="reveal relative overflow-hidden" ref={trackRef}>
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${idx * 100}%)` }}
          >
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="min-w-full px-2 md:px-12"
              >
                <div className="bg-pearl/85 backdrop-blur-md rounded-3xl p-10 md:p-14 shadow-soft border border-rose-gold-soft/30">
                  <span className="font-script text-6xl text-rose-gold leading-none">
                    “
                  </span>
                  <p className="font-serif italic text-xl md:text-2xl text-foreground/85 leading-relaxed -mt-4">
                    {t.text}
                  </p>
                  <footer className="mt-8 flex items-center justify-center gap-3 text-rose-gold-deep">
                    <Star />
                    <span className="uppercase tracking-[0.3em] text-xs">
                      {t.name}
                    </span>
                    <Star />
                  </footer>
                </div>
              </blockquote>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              aria-label="Anterior"
              onClick={() =>
                setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
              }
              className="w-10 h-10 rounded-full border border-rose-gold/50 text-rose-gold-deep hover:bg-rose-gold/10 grid place-items-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Depoimento ${i + 1}`}
                  onClick={() => setIdx(i)}
                  className={`relative h-1.5 rounded-full transition-all after:absolute after:-inset-x-1 after:-inset-y-4 after:content-[""] ${
                    i === idx
                      ? "w-8 bg-rose-gold-deep"
                      : "w-2 bg-rose-gold/40"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Próximo"
              onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-rose-gold/50 text-rose-gold-deep hover:bg-rose-gold/10 grid place-items-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").slice(0, 80);
    const msg = String(fd.get("message") || "").slice(0, 500);
    const text = `Olá Simone! Sou ${name}. ${msg}`;
    const url = waLink(text);
    const win = window.open(url, "_blank");
    // Se o navegador bloquear a nova aba, abre o WhatsApp na mesma aba
    if (!win) window.location.href = url;
    setSent(true);
  };

  return (
    <section id="contato" className="py-28 bg-pearl">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14">
        <div className="reveal">
          <p className="divider-rose text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6">
            Contato
          </p>
          <h2 className="font-script text-5xl md:text-6xl text-rose-gold-gradient leading-[1.3] pb-3 mb-6">
            Vamos conversar
          </h2>
          <p className="text-foreground/75 leading-relaxed mb-10 max-w-md">
            Conte para mim o que você está buscando. Respondo pessoalmente cada
            mensagem para desenhar o protocolo ideal para você.
          </p>
          <ul className="space-y-5 text-foreground/80">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-rose-gold-deep mt-0.5" />
              <span>Avenidas Das Figueiras 180, Villa Flora - Hibiscos 73 · Votorantim</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-rose-gold-deep mt-0.5" />
              <span>+55 (15) 99738-0325</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-rose-gold-deep mt-0.5" />
              <span>contato@simonedias.com.br</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-rose-gold-deep mt-0.5" />
              <span>Seg a Sex · 9h às 19h30 (mediante agendamento)</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="reveal bg-gradient-blush rounded-3xl p-8 md:p-10 shadow-soft border border-rose-gold-soft/30"
        >
          <h3 className="font-serif text-2xl text-foreground mb-1">
            Solicite seu horário
          </h3>
          <p className="text-sm text-foreground/65 mb-6">
            Enviaremos sua mensagem direto pelo WhatsApp.
          </p>
          <div className="space-y-4">
            <input
              required
              maxLength={80}
              name="name"
              placeholder="Seu nome"
              className="w-full px-5 py-3 rounded-full bg-pearl/80 border border-rose-gold-soft/40 focus:border-rose-gold-deep focus:outline-none text-foreground placeholder:text-foreground/45"
            />
            <textarea
              required
              maxLength={500}
              name="message"
              rows={4}
              placeholder="Conte um pouco sobre o que procura..."
              className="w-full px-5 py-3 rounded-2xl bg-pearl/80 border border-rose-gold-soft/40 focus:border-rose-gold-deep focus:outline-none text-foreground placeholder:text-foreground/45 resize-none"
            />
            <button
              type="submit"
              className="w-full px-6 py-4 rounded-full bg-gradient-rose text-pearl uppercase text-xs tracking-[0.15em] sm:tracking-[0.25em] whitespace-nowrap shadow-soft hover:shadow-rose transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar pelo WhatsApp
            </button>
            {sent && (
              <p className="text-xs text-rose-gold-deep text-center">
                Abrindo o WhatsApp...
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cocoa text-foreground/75 pt-16 pb-28 md:pb-8">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <img
            src={logoAsset.url}
            alt="Simone Dias"
            className="h-16 w-auto object-contain mb-4"
          />
          <p className="text-sm leading-relaxed text-foreground/75 max-w-xs">
            Estética personalizada que une técnica, sensibilidade e sofisticação.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-lg text-foreground mb-4">
            Navegação
          </h4>
          <ul className="space-y-2 text-sm text-foreground/90">
            {[
              ["Sobre", "#sobre"],
              ["Serviços", "#servicos"],
              ["Resultados", "#resultados"],
              ["Depoimentos", "#depoimentos"],
              ["Contato", "#contato"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className="hover:text-foreground transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-foreground mb-4">
            Redes
          </h4>
          <div className="flex gap-3 mb-6">
            <a
              href="https://www.instagram.com/simonesteticaper/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 grid place-items-center rounded-full border border-foreground/40 text-foreground hover:bg-rose-gold/30 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={waLink("Olá Simone!")}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 grid place-items-center rounded-full border border-foreground/40 text-foreground hover:bg-rose-gold/30 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
          <p className="text-xs text-foreground/80 leading-relaxed">
            Atendimento com hora marcada.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-foreground/20 text-center text-xs text-foreground/80">
        © {new Date().getFullYear()} Simone Dias · Estética Personalizada. Todos
        os direitos reservados.
        <p className="mt-2 text-foreground/60">
          Site desenvolvido por{" "}
          <a
            href="https://github.com/joaofeiteira"
            target="_blank"
            rel="noreferrer"
            className="text-foreground/85 underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-rose-gold transition-colors"
          >
            João Feiteira
          </a>
        </p>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={waLink("Olá Simone, vim pelo site!")}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-rose hover:scale-110 transition-transform"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden>
        <path d="M16 .5C7.4.5.5 7.4.5 16c0 2.8.7 5.4 2.1 7.8L.5 31.5l7.9-2.1c2.3 1.3 4.9 2 7.6 2 8.6 0 15.5-7 15.5-15.5S24.6.5 16 .5zm0 28.2c-2.4 0-4.7-.6-6.7-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5C3.7 20.6 3 18.3 3 16 3 8.8 8.8 3 16 3s13 5.8 13 13-5.8 12.7-13 12.7zm7.1-9.5c-.4-.2-2.3-1.1-2.6-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-2.3-1.1-3.8-2-5.3-4.6-.4-.7.4-.6 1.1-2.1.1-.3.1-.5 0-.7-.1-.2-.9-2.1-1.2-2.9-.3-.7-.6-.6-.9-.6h-.7c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.2 3.3 1.4 3.6c.2.3 2.5 3.8 6 5.3 2.1.9 2.9 1 4 .8.6-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5z" />
      </svg>
    </a>
  );
}

function Home() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Results />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
