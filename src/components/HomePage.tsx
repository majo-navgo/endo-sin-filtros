import { useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import {
  BLOG_ARTICLES,
  HOME_FAQS,
  IMAGES,
  PAGE_PATHS,
  type PageId,
} from '../data/endoData';
import { EditorialImage } from './EditorialImage';

interface HomePageProps {
  onNavigate: (page: PageId, blogSlug?: string | null) => void;
}

const SILENT_WEIGHTS = [
  '“Es normal que te duela la regla, tómate algo y sigue con tu día.”',
  '“La ecografía básica salió limpia; seguro es estrés o colon irritable.”',
  '“Llegar por fin al especialista y olvidar la mitad de tus síntomas en diez minutos.”',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const go = (e: MouseEvent<HTMLAnchorElement>, page: PageId, slug?: string | null) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, slug);
  };

  const featuredJournal = BLOG_ARTICLES.slice(0, 2);

  return (
    <main>
      {/* 1. HERO — Full-bleed luminous radial golden-yellow aura */}
      <section className="relative min-h-[88vh] lg:min-h-[94vh] w-full flex items-end overflow-hidden bg-endo-radial">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#FFC425]/22 blur-3xl"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-14 sm:pb-20 flex items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#5A5347]">
              Comunidad y guía de endometriosis
            </p>

            <h1 className="font-display text-[clamp(3.35rem,7.8vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.03em] text-[#1B1915] [text-wrap:balance]">
              Endo sin filtro.
            </h1>

            <p className="font-display text-xl sm:text-2xl lg:text-[28px] leading-snug text-[#1B1915]/92 font-normal max-w-2xl [text-wrap:balance]">
              Una chica con endo, miles de historias compartidas.
            </p>

            <p className="text-base sm:text-lg text-[#5A5347] leading-relaxed max-w-xl">
              Información clara sin tecnicismos fríos, relatos reales que acompañan y una ficha médica interactiva para llegar escuchada y preparada a tu próxima consulta.
            </p>

            <div className="pt-3 flex flex-col items-start gap-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PAGE_PATHS['preparar-consulta']}
                  onClick={(e) => go(e, 'preparar-consulta')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-[#FFB300] text-[#1B1915] font-semibold text-sm sm:text-base hover:bg-[#EAA300] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs"
                >
                  Preparar mi próxima consulta
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={PAGE_PATHS.blog}
                  onClick={(e) => go(e, 'blog')}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-md border border-[#1B1915]/20 bg-[#FCFBF7]/70 text-[#1B1915] font-medium text-sm sm:text-base hover:bg-[#FFF6D1] transition-colors whitespace-nowrap shrink-0"
                >
                  Leer el blog
                </a>
              </div>

              <span className="text-xs sm:text-sm text-[#5A5347]">
                Gratuita · Descargable, imprimible en PDF y guardable para tu médico
              </span>
            </div>
          </div>

          {/* Halcyon-style vertical scroll cue */}
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col items-center gap-3 pb-1 text-[#5A5347] shrink-0"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] [writing-mode:vertical-rl]">
              Explorar
            </span>
            <span className="w-px h-14 bg-[#1B1915]/45 animate-line-grow" />
          </div>
        </div>
      </section>

      {/* 2. IDENTIFICATION — Halcyon dark transition section with golden-yellow typography accents */}
      <section className="bg-[#1B1915] text-[#FCFBF7] py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FFB300]">
              Lo que cargas en silencio
            </p>
            <h2 className="font-display text-[clamp(2.35rem,5.2vw,4.35rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#FCFBF7] [text-wrap:balance]">
              El dolor invisible pesa el doble cuando nadie te cree.
            </h2>
          </div>

          <div className="border-t border-[#FFB300]/25">
            {SILENT_WEIGHTS.map((quote) => (
              <div
                key={quote}
                className="py-7 sm:py-9 border-b border-[#FFB300]/25 flex items-baseline justify-between gap-6"
              >
                <p className="font-display italic text-xl sm:text-2xl lg:text-[28px] font-light leading-snug text-[#FCFBF7]/88 max-w-4xl">
                  {quote}
                </p>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-2.5 h-2.5 rounded-full bg-[#FFB300] shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GOLDEN YELLOW CONTEXT STRIP — More yellow editorial data band */}
      <section className="bg-[#FFB300] text-[#1B1915] border-y border-[#1B1915]/15">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-11 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1B1915]/15">
            <div className="py-4 sm:py-0 sm:pr-6 space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight tabular-nums">
                1 de cada 10
              </p>
              <p className="text-sm text-[#1B1915]/85 leading-relaxed">
                mujeres y personas menstruantes viven con endometriosis en edad reproductiva.
              </p>
            </div>
            <div className="py-4 sm:py-0 sm:px-6 space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight tabular-nums">
                7 a 10 años
              </p>
              <p className="text-sm text-[#1B1915]/85 leading-relaxed">
                es la demora media histórica para recibir un diagnóstico adecuado.
              </p>
            </div>
            <div className="py-4 sm:py-0 sm:px-6 space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight tabular-nums">
                190+ millones
              </p>
              <p className="text-sm text-[#1B1915]/85 leading-relaxed">
                de historias en el mundo que merecen escucha clínica sin prejuicios.
              </p>
            </div>
            <div className="py-4 sm:py-0 sm:pl-6 space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-medium tracking-tight tabular-nums">
                1 ficha clara
              </p>
              <p className="text-sm text-[#1B1915]/85 leading-relaxed">
                ordena tus síntomas, dolor y notas antes de cruzar la puerta de consulta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. APPROACH — Halcyon 2x2 Architectural Fine-Line Grid (gateways to separate pages) */}
      <section className="bg-[#FCFBF7] py-20 md:py-28 border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B77900]">
                Cada pestaña es su propio espacio
              </p>
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#1B1915] [text-wrap:balance]">
                Información, historias y preparación clínica sin ruido.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5A5347] max-w-sm leading-relaxed">
              Separamos cada recurso en su propia página para que vayas directo a lo que hoy necesita tu cuerpo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#1B1915]/12 bg-[#FCFBF7]">
            {/* Cell 1: Preparar consulta */}
            <a
              href={PAGE_PATHS['preparar-consulta']}
              onClick={(e) => go(e, 'preparar-consulta')}
              className="group relative p-8 sm:p-11 border-b border-[#1B1915]/12 lg:border-r bg-[#FFF9E3] hover:bg-[#FFF1BA] transition-colors duration-200 flex flex-col justify-between gap-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6500]">
                    Herramienta de consulta
                  </span>
                  <span className="font-display text-4xl font-light text-[#1B1915]/15 tabular-nums">
                    01
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915] group-hover:translate-x-1 transition-transform">
                  Prepara tu próxima cita médica.
                </h3>
                <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                  Marca cada síntoma que sientes, ajusta tu escala de dolor, añade notas y preguntas, y descarga, imprime o guarda tu ficha clínica lista para el doctor.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1915]">
                Abrir ficha interactiva
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            {/* Cell 2: Qué es la Endo */}
            <a
              href={PAGE_PATHS['sobre-endo']}
              onClick={(e) => go(e, 'sobre-endo')}
              className="group relative p-8 sm:p-11 border-b border-[#1B1915]/12 bg-[#FCFBF7] hover:bg-[#FFF8DC] transition-colors duration-200 flex flex-col justify-between gap-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6500]">
                    Guía médica clara
                  </span>
                  <span className="font-display text-4xl font-light text-[#1B1915]/15 tabular-nums">
                    02
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915] group-hover:translate-x-1 transition-transform">
                  Qué es la endometriosis, sin mitos.
                </h3>
                <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                  Descubre cómo se manifiesta en todo el cuerpo, por qué una ecografía básica puede no bastar y qué responde la evidencia frente a las frases de siempre.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1915]">
                Ir a Qué es la Endo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            {/* Cell 3: Historias — typographic golden-yellow card (no image) */}
            <a
              href={PAGE_PATHS.historias}
              onClick={(e) => go(e, 'historias')}
              className="group relative p-8 sm:p-11 border-b lg:border-b-0 lg:border-r border-[#1B1915]/12 bg-[#FFB300] hover:bg-[#FFC133] transition-colors duration-200 flex flex-col justify-between gap-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B1915]/80">
                    Comunidad en amarillo
                  </span>
                  <span className="font-display text-4xl font-light text-[#1B1915]/25 tabular-nums">
                    03
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915] group-hover:translate-x-1 transition-transform">
                  Historias reales que te recuerdan que no estás exagerando.
                </h3>
                <p className="text-sm sm:text-base text-[#1B1915]/85 leading-relaxed">
                  Lee relatos sin filtro sobre diagnóstico tardío, cirugía, vida diaria y salud mental, o comparte tu propia historia con la comunidad.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1915]">
                Leer y compartir historias
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            {/* Cell 4: Blog Editorial */}
            <a
              href={PAGE_PATHS.blog}
              onClick={(e) => go(e, 'blog')}
              className="group relative p-8 sm:p-11 bg-[#FFF9E3] hover:bg-[#FFF1BA] transition-colors duration-200 flex flex-col justify-between gap-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6500]">
                    Blog y diario editorial
                  </span>
                  <span className="font-display text-4xl font-light text-[#1B1915]/15 tabular-nums">
                    04
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915] group-hover:translate-x-1 transition-transform">
                  Lecturas sobre cuerpo, inflamación y derechos.
                </h3>
                <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                  Artículos curados sobre el “endo belly”, suelo pélvico hiperactivo, fatiga crónica invisible y cómo pedir adaptaciones laborales sin culpa.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1915]">
                Explorar el Blog
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. DARK MID-PAGE CTA STRIP — Halcyon #services-cta inspired */}
      <section className="bg-[#1B1915] text-[#FCFBF7] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display italic text-2xl sm:text-[28px] font-light text-[#FCFBF7]/90">
            ¿Tienes cita ginecológica pronto y no sabes por dónde empezar?
          </p>
          <a
            href={PAGE_PATHS['preparar-consulta']}
            onClick={(e) => go(e, 'preparar-consulta')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFB300] border-b border-[#FFB300]/50 pb-1 hover:text-[#FFC425] hover:border-[#FFC425] transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            Preparar mi ficha gratis
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 6. PROCESS — Halcyon Cinematic Banner + 3-Column Hairline Steps */}
      <section className="bg-[#FCFBF7] py-20 md:py-28 border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B77900]">
              Cómo funciona la guía de consulta
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.8vw,4rem)] font-light leading-[1.04] tracking-[-0.025em] text-[#1B1915]">
              Llega escuchada en tres pasos.
            </h2>
          </div>

          <div className="relative h-[260px] sm:h-[360px] overflow-hidden border border-[#1B1915]/12 group">
            <EditorialImage
              src={IMAGES.communitySisterhood}
              alt="Dos mujeres conversando en una sala luminosa con cojines amarillos"
              aspectClass="aspect-auto"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1B1915]/55 via-transparent to-transparent"
            />
            <span className="absolute bottom-5 right-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFD54F]">
              Un comienzo más claro
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#1B1915]/12">
            <div className="py-8 md:pr-8 border-b md:border-b-0 md:border-r border-[#1B1915]/12 space-y-3">
              <p className="font-display text-4xl font-light text-[#FFB300] tabular-nums">01</p>
              <h3 className="font-display text-2xl font-normal text-[#1B1915]">
                Marca lo que sientes.
              </h3>
              <p className="text-sm text-[#5A5347] leading-relaxed">
                Selecciona síntomas pélvicos, digestivos, urinarios, fatiga o sangrado. Nada queda fuera por parecer “menor”.
              </p>
            </div>

            <div className="py-8 md:px-8 border-b md:border-b-0 md:border-r border-[#1B1915]/12 space-y-3">
              <p className="font-display text-4xl font-light text-[#FFB300] tabular-nums">02</p>
              <h3 className="font-display text-2xl font-normal text-[#1B1915]">
                Ordena dolor y notas.
              </h3>
              <p className="text-sm text-[#5A5347] leading-relaxed">
                Registra tu escala de dolor, días incapacitantes, tratamientos anteriores y las preguntas clave para tu médico.
              </p>
            </div>

            <div className="py-8 md:pl-8 space-y-3">
              <p className="font-display text-4xl font-light text-[#FFB300] tabular-nums">03</p>
              <h3 className="font-display text-2xl font-normal text-[#1B1915]">
                Descarga, imprime o guarda.
              </h3>
              <p className="text-sm text-[#5A5347] leading-relaxed">
                Llévate una ficha clínica limpia en PDF, archivo descargable o guardada en tu navegador para futuras revisiones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. JOURNAL TEASER — Halcyon 2-column 16:9 Blog preview linking to /blog */}
      <section className="bg-[#FFF9E3] py-20 md:py-24 border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
                Desde el Blog
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-[#1B1915]">
                Lecturas recientes con rigor y calma.
              </h2>
            </div>

            <a
              href={PAGE_PATHS.blog}
              onClick={(e) => go(e, 'blog')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1B1915] border-b border-[#1B1915]/40 pb-1 hover:border-[#FFB300] transition-colors w-fit shrink-0"
            >
              Ver todo el blog
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredJournal.map((article) => (
              <a
                key={article.slug}
                href={`/blog/${encodeURIComponent(article.slug)}`}
                onClick={(e) => go(e, 'blog', article.slug)}
                className="group block bg-[#FCFBF7] border border-[#1B1915]/12 hover:border-[#FFB300] transition-colors"
              >
                {article.image && (
                  <div className="overflow-hidden border-b border-[#1B1915]/10 bg-[#FFF3C4]">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt ?? article.title}
                      aspectClass="aspect-[16/9]"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="p-7 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                      {article.category}
                    </span>
                    <span className="text-xs text-[#5A5347]">{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl font-normal leading-snug text-[#1B1915] group-hover:text-[#7A5000] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#5A5347] leading-relaxed line-clamp-2">
                    {article.subtitle}
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-[#1B1915]/10">
                    <span className="text-xs text-[#5A5347]">{article.date}</span>
                    <span className="w-8 h-8 rounded-full border border-[#1B1915]/20 flex items-center justify-center text-[#1B1915] group-hover:bg-[#FFB300] group-hover:border-[#FFB300] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ — Halcyon 2-column hairline accordion */}
      <section className="bg-[#FCFBF7] py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B77900]">
              Dudas frecuentes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-[#1B1915]">
              Detalles útiles antes de empezar.
            </h2>
            <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
              Todo lo que construimos está pensado para acompañarte sin fricción ni tecnicismos.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#1B1915]/12">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="border-b border-[#1B1915]/12">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-lg sm:text-xl font-normal text-[#1B1915] group-hover:text-[#7A5000] transition-colors">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#FFB300] border-[#FFB300] text-[#1B1915] rotate-45'
                          : 'border-[#1B1915]/25 text-[#1B1915] group-hover:border-[#FFB300]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-[#5A5347] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
