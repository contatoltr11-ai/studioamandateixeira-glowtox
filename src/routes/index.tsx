import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { WhatsappButton, WhatsappIcon } from "@/components/WhatsappButton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ADDRESS, CNPJ, HOURS, INSTAGRAM, TESTIMONIALS, WHATSAPP_URL } from "@/lib/site";
import { trackWhatsappClick } from "@/lib/tracking";

/** Imagens servidas pelo próprio site (public/images), funcionam em qualquer hospedagem. */
const duo = { url: "/images/amanda-e-dra-leticia.webp" };
const tox = { url: "/images/tox-antes-depois.webp" };
const glow = { url: "/images/glow-antes-depois.webp" };
const tox2 = { url: "/images/tox-antes-depois-2.webp" };
const tox3 = { url: "/images/tox-antes-depois-3.webp" };
const glowRosto = { url: "/images/glow-antes-depois-rosto.webp" };
const s1 = { url: "/images/foto-6447.webp" };
const s2 = { url: "/images/foto-6767.webp" };
const s3 = { url: "/images/foto-7081.webp" };

const SITE_URL = "https://studioamandateixeira-glowtox.vercel.app/";
const TITLE ="Glow & Tox · Toxina botulínica e limpeza de pele em Lavras-MG | Studio Amanda Teixeira";
const DESC = "Protocolo Glow & Tox: toxina botulínica com a Dra. Letícia Fonseca (CRO 79422) e limpeza de pele com Amanda Teixeira. Agende sua avaliação em Lavras-MG.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}images/og-glowtox.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Amp = () => <em className="font-serif italic text-gold">&amp;</em>;
const Spark = ({ className = "" }: { className?: string }) => <span aria-hidden className={`text-gold ${className}`}>✦</span>;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-xs font-medium tracking-[0.3em] text-gold">
      <span className="h-px w-6 shrink-0 bg-gold/60 sm:w-10" /><span className="whitespace-nowrap">{children}</span><span className="h-px w-6 shrink-0 bg-gold/60 sm:w-10" />
    </div>
  );
}

const FAQ = [
  ["Dói?", "O desconforto é mínimo e passageiro. Avaliamos cada caso para o seu conforto."],
  ["Quanto tempo dura a toxina?", "Em média, de 4 a 6 meses, variando de pessoa para pessoa."],
  ["Posso fazer as duas etapas no mesmo dia?", "Não. A limpeza é feita cerca de 7 dias após a toxina, para não pressionar a região tratada e garantir o melhor resultado."],
  ["Fica com aspecto artificial?", "Nosso foco é a naturalidade: o planejamento é individual e respeita a sua expressão."],
  ["Quem não pode fazer?", "Gestantes, lactantes e algumas condições de saúde. Tudo é avaliado na consulta."],
  ["E se eu precisar de algum ajuste?", "Você tem retorno em 15 dias, incluso no protocolo, para avaliarmos o resultado e fazer ajustes se necessário."],
  ["Quais as formas de pagamento?", "R$ 999 à vista no Pix ou em 3x de R$ 333 sem juros no cartão. A limpeza de pele vem de presente."],
  ["Como agendo?", "Pelo botão de WhatsApp. Nossa equipe responde e confirma o seu horário."],
] as const;

/** Dias até o fim da aplicação (15/12), no fuso de Brasília. Calculado só no navegador. */
function useFaltam() {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
    const [y = 0, m = 0, d = 0] = hoje.split("-").map(Number);
    const dias = Math.round((Date.UTC(y, 11, 15) - Date.UTC(y, m - 1, d)) / 86400000);
    if (m === 12 && dias === 0) setTxt("último dia");
    else if (dias === 1) setTxt("falta 1 dia");
    else if (dias > 1 && dias <= 31) setTxt(`faltam ${dias} dias`);
  }, []);
  return txt;
}

function Index() {
  const faltam = useFaltam();
  const heroCta = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = heroCta.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e) setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="bg-background pb-24 text-foreground md:pb-0">
      {/* Faixa de oferta */}
      <a href="#oferta" className="block bg-ink px-4 py-2.5 text-center text-[13px] tracking-wide text-ivory">
        <span className="text-gold">✦</span> Faça o Tox e <span className="font-medium text-gold-light">ganhe o Glow</span> · até 15/12 <span className="text-gold">✦</span>
      </a>
      {/* 1 Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-14 pb-20 text-center md:pt-20">
        <Eyebrow>EDIÇÃO RÉVEILLON</Eyebrow>
        <h1 className="mt-6 text-6xl leading-none md:text-8xl">Glow <Amp /> Tox</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
          Toxina botulínica com a Dra. Letícia + limpeza de pele de presente. Pele iluminada e expressão descansada para chegar ao Réveillon.
        </p>
        <div ref={heroCta} className="mt-10 flex flex-col items-center gap-3">
          <WhatsappButton />
          <p className="text-sm tracking-wide text-muted-foreground">Aplicação até 15/12 · retorno em 15 dias incluso</p>
        </div>
        <figure className="mx-auto mt-10 max-w-3xl">
          <img src={duo.url} alt="Amanda Teixeira e Dra. Letícia Fonseca no Studio" width={1600} height={1302}
            fetchPriority="high" className="aspect-[16/13] w-full rounded-2xl object-cover shadow-soft" />
          <figcaption className="mt-4 grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <span className="text-left">Amanda Teixeira · Estética Regenerativa</span>
            <span className="text-right">Dra. Letícia Fonseca · CRO 79422</span>
          </figcaption>
        </figure>
        <a href="#depoimentos" className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <span className="tracking-wider text-gold">★★★★★</span> Nota 4,9 no Google
        </a>
      </section>

      {/* Resultados */}
      <section className="bg-card px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl md:text-5xl">Resultados de clientes do Studio</h2>
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {([
              [tox3, "Tox · Dra. Letícia Fonseca · CRO 79422", 1320, 2346, false],
              [glowRosto, "Glow · limpeza de pele", 1024, 1536, true],
              [tox2, "Tox · Dra. Letícia Fonseca · CRO 79422", 908, 1600, false],
              [glow, "Glow · limpeza de pele", 1199, 1729, false],
              [tox, "Tox · Dra. Letícia Fonseca · CRO 79422", 1320, 1654, false],
            ] as const).map(([img, cap, w, h, ladoALado]) => (
              <figure key={img.url} className="w-[80%] shrink-0 snap-center md:w-auto">
                <div className="relative">
                  <img src={img.url} alt={`Antes e depois — ${cap}`} loading="lazy" decoding="async"
                    width={w} height={h} className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-gold-light">ANTES</span>
                  <span className={`absolute rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-gold-light ${ladoALado ? "left-[calc(50%+0.75rem)] top-3" : "left-3 top-[calc(50%+0.75rem)]"}`}>DEPOIS</span>
                </div>
                <figcaption className="mt-3 text-sm tracking-wide text-muted-foreground">{cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs tracking-[0.2em] text-gold md:hidden">DESLIZE →</p>
        </div>
      </section>

      {/* 2 */}
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <Spark />
          <h2 className="mt-3 text-4xl md:text-5xl">O tempo certo para o resultado completo</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A toxina botulínica leva de 7 a 15 dias para atingir o efeito completo. Por isso, a aplicação até 15/12 garante que você chegue às festas com a expressão descansada e natural, sem correria.
          </p>
        </div>
      </section>

      {/* 3 */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <Eyebrow>COMO FUNCIONA</Eyebrow>
        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <Step n="01" title="Tox" text="Toxina botulínica com a Dra. Letícia Fonseca (CRO 79422). Suaviza as linhas de expressão da testa e da região dos olhos com naturalidade. Aplicação até 15/12, com retorno em 15 dias para ajustes." />
          <div className="flex justify-center"><span className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 text-gold"><Plus className="h-5 w-5" /></span></div>
          <Step n="02" title="Glow" text="Limpeza de pele com Amanda Teixeira. Remove impurezas e cravos e devolve o viço da pele, cerca de 7 dias após a aplicação." />
        </div>
        <p className="mt-12 text-center font-serif text-2xl italic">Duas especialistas, um protocolo: cada etapa no seu tempo certo.</p>
      </section>

      {/* Oferta */}
      <section id="oferta" className="scroll-mt-4 px-6 py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-gold/40 bg-card p-8 text-center shadow-soft">
          <Eyebrow>CONDIÇÃO RÉVEILLON</Eyebrow>
          <h2 className="mt-5 text-4xl leading-tight">Faça o Tox e ganhe o Glow</h2>
          <ul className="mt-7 space-y-3 text-left text-base">
            <li className="flex gap-3"><Spark /><span>Toxina botulínica com a Dra. Letícia Fonseca</span></li>
            <li className="flex gap-3"><Spark /><span>Limpeza de pele com Amanda Teixeira, <strong className="font-medium">de presente</strong></span></li>
            <li className="flex gap-3"><Spark /><span>Retorno em 15 dias para ajustes, incluso</span></li>
          </ul>
          <div className="mt-8 border-t border-gold/30 pt-7">
            <p className="text-sm text-muted-foreground">Separado: <span className="line-through">R$ 1.249</span></p>
            <p className="mt-1 text-sm tracking-[0.2em] text-gold">NO PROTOCOLO</p>
            <p className="font-serif text-6xl leading-none">R$ 999</p>
            <p className="mt-3 text-base text-muted-foreground">à vista no Pix ou <strong className="font-medium text-foreground">3x de R$ 333 sem juros</strong></p>
          </div>
          <div className="mt-8"><WhatsappButton className="w-full whitespace-nowrap px-5" /></div>
          <p className="mt-3 text-sm text-muted-foreground">Aplicação até 15/12{faltam && ` · ${faltam}`}</p>
        </div>
      </section>

      {/* 5 */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-center text-4xl md:text-5xl">Quem cuida de você</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <Bio src="/images/amanda.webp" pos="50% 30%" name="Amanda Teixeira" role="Estética Regenerativa"
            text="Sua beleza, minha especialidade. Especialista em estética regenerativa, com formação em Biomedicina, cuida de pele, sobrancelhas, saúde capilar e remoção a laser." />
          <Bio src="/images/dra-leticia.webp" pos="50% 12%" name="Dra. Letícia Fonseca" role="CRO-MG 79422 · Criadora do Método ESSENCE"
            text="Especialista em revelar a melhor versão de cada rosto. Atua com perfiloplastia, toxina botulínica e Protocolo 3D Olheiras, é mentora de profissionais e atende em Minas Gerais e São Paulo." />
        </div>
      </section>

      {/* 6 */}
      {(
        <section id="depoimentos" className="bg-ink px-6 py-20 text-ivory">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-4xl md:text-5xl">O que dizem nossas clientes</h2>
            <figure className="mx-auto mt-10 max-w-xs">
              <video
                src="/videos/depoimento-dra-leticia.mp4"
                poster="/images/depoimento-poster.webp"
                controls
                playsInline
                preload="none"
                width={590}
                height={1280}
                className="aspect-[590/1280] w-full rounded-2xl border border-gold/30 object-cover shadow-soft"
              />
              <figcaption className="mt-4 text-sm text-gold-light">Depoimento de uma cliente sobre a Dra. Letícia Fonseca</figcaption>
            </figure>
            <div className={TESTIMONIALS.length > 0 ? "mt-10 grid gap-6 md:grid-cols-3" : "hidden"}>
              {TESTIMONIALS.map((t) => (
                <blockquote key={t.name} className="rounded-2xl border border-gold/30 p-7 text-left">
                  <Spark />
                  <p className="mt-3 font-serif text-xl italic leading-snug">“{t.text}”</p>
                  <footer className="mt-5 flex items-center justify-between text-sm text-gold-light"><span>{t.name}</span><span className="tracking-wider" aria-label="5 estrelas no Google">★★★★★ · Google</span></footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7 */}
      <section className="bg-card px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-4xl md:text-5xl">Um espaço pensado para o seu momento</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            <img src={s1.url} alt="Recepção do Studio Amanda Teixeira decorada para o Natal" loading="lazy" decoding="async" width={1200} height={1600} className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft" />
            <img src={s2.url} alt="Café servido às clientes no Studio" loading="lazy" decoding="async" width={1600} height={2134} className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft" />
            <img src={s3.url} alt="Recepção do Studio Amanda Teixeira" loading="lazy" decoding="async" width={1200} height={1600} className="col-span-2 aspect-[4/3] w-full rounded-2xl object-cover shadow-soft md:col-span-1 md:aspect-[4/5]" />
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div><p className="text-xs font-medium tracking-[0.3em] text-gold">ENDEREÇO</p><p className="mt-2">{ADDRESS}</p></div>
              <div><p className="text-xs font-medium tracking-[0.3em] text-gold">HORÁRIO</p>{HOURS.map((h) => <p key={h} className="mt-2">{h}</p>)}</div>
            </div>
            <iframe title="Mapa do Studio Amanda Teixeira" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
              className="h-64 w-full rounded-2xl border-0 shadow-soft" />
          </div>
        </div>
      </section>

      {/* 8 */}
      <section className="mx-auto max-w-2xl px-6 py-20">
        <h2 className="text-center text-4xl md:text-5xl">Dúvidas frequentes</h2>
        <Accordion type="single" collapsible className="mt-10">
          {FAQ.map(([q, a]) => (
            <AccordionItem key={q} value={q} className="border-gold/30">
              <AccordionTrigger className="font-serif text-xl font-medium hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 9 */}
      <section className="bg-card px-6 py-20 text-center">
        <Spark />
        <h2 className="mx-auto mt-3 max-w-xl text-4xl md:text-5xl">Comece seu Réveillon com antecedência</h2>
        <p className="mt-5 text-muted-foreground">Faça o Tox e ganhe o Glow: R$ 999 ou 3x de R$ 333 sem juros.<br />Aplicação da toxina até 15/12{faltam && ` · ${faltam}`}.</p>
        <div className="mt-8"><WhatsappButton /></div>
      </section>

      {/* 10 */}
      <footer className="border-t border-gold/30 px-6 py-12 text-center text-sm leading-relaxed text-muted-foreground">
        <p className="font-serif text-lg text-foreground">Studio Amanda Teixeira · Lavras-MG</p>
        <p className="mt-2">Responsável técnica pelos procedimentos com toxina: Dra. Letícia Fonseca · CRO 79422</p>
        <p>CNPJ: {CNPJ}</p>
        <p className="mt-4 flex justify-center gap-5">
          <Link to="/privacidade" className="underline-offset-4 hover:underline">Política de Privacidade</Link>
          <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">@{INSTAGRAM}</a>
        </p>
      </footer>

      {/* Mobile sticky */}
      <div className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-background/90 p-3 backdrop-blur transition-transform duration-300 md:hidden ${showSticky ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showSticky}>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={trackWhatsappClick}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient py-3.5 text-sm font-medium text-ink shadow-soft">
          <WhatsappIcon /> Agendar minha avaliação
        </a>
      </div>
    </div>
  );
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-gold/30 bg-card p-8 shadow-soft">
      <p className="text-xs tracking-[0.3em] text-gold">ETAPA {n}</p>
      <h3 className="mt-3 text-4xl">{title}</h3>
      <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}

function Bio({ src, pos, name, role, text }: { src: string; pos: string; name: string; role: string; text: string }) {
  return (
    <article className="text-center md:text-left">
      <div className="mx-auto h-48 w-48 overflow-hidden rounded-2xl shadow-soft md:mx-0">
        <img src={src} alt={name} loading="lazy" decoding="async" width={900} height={1200}
          style={{ objectPosition: pos }} className="h-full w-full object-cover" />
      </div>
      <h3 className="mt-6 text-3xl">{name}</h3>
      <p className="mt-1 text-sm tracking-wide text-gold">{role}</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}
