import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { PAGE_PATHS, type PageId } from '../data/endoData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="no-print bg-[#1B1915] text-[#FCFBF7]">
      <div className="h-1.5 w-full bg-[#FFB300]" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 sm:pt-24 pb-12 space-y-16">
        {/* Halcyon-inspired Oversized Editorial CTA Header */}
        <div className="space-y-8 pb-14 border-b border-white/10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FFB300]">
            Endo sin filtro · Comunidad en amarillo
          </p>
          <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.75rem)] font-light leading-[0.96] tracking-[-0.03em] text-[#FCFBF7] max-w-4xl [text-wrap:balance]">
            Estamos aquí cuando decidas nombrar tu dolor.
          </h2>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={PAGE_PATHS['preparar-consulta']}
              onClick={(e) => go(e, 'preparar-consulta')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-[#FFB300] text-[#1B1915] font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] hover:bg-[#FFC425] transition-colors"
            >
              Preparar mi próxima consulta
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={PAGE_PATHS.blog}
              onClick={(e) => go(e, 'blog')}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-md border border-white/25 text-[#FCFBF7] font-medium text-xs sm:text-sm uppercase tracking-[0.12em] hover:border-[#FFB300] hover:text-[#FFB300] transition-colors"
            >
              Explorar el blog
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href={PAGE_PATHS.inicio}
              onClick={(e) => go(e, 'inicio')}
              className="font-display text-2xl font-medium text-[#FCFBF7] inline-block"
            >
              Endo sin filtro.
            </a>
            <p className="font-display italic text-lg text-[#FFD54F]">
              Una chica con endo, miles de historias compartidas.
            </p>
            <p className="text-sm text-[#FCFBF7]/65 leading-relaxed max-w-md">
              Un espacio editorial y comunitario en español creado para visibilizar la endometriosis sin filtros y ayudarte a llegar escuchada a tu consulta médica.
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-[#FFB300]/35 bg-[#FFB300]/10 text-xs text-[#FFD54F]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#FFB300] animate-endo-pulse"
              />
              <span>Lazo amarillo · El dolor incapacitante nunca es normal</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFB300]">
              Páginas
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FCFBF7]/75">
              <li>
                <a
                  href={PAGE_PATHS.inicio}
                  onClick={(e) => go(e, 'inicio')}
                  className="hover:text-[#FFB300] transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href={PAGE_PATHS['sobre-endo']}
                  onClick={(e) => go(e, 'sobre-endo')}
                  className="hover:text-[#FFB300] transition-colors"
                >
                  Qué es la Endo
                </a>
              </li>
              <li>
                <a
                  href={PAGE_PATHS.historias}
                  onClick={(e) => go(e, 'historias')}
                  className="hover:text-[#FFB300] transition-colors"
                >
                  Historias compartidas
                </a>
              </li>
              <li>
                <a
                  href={PAGE_PATHS.blog}
                  onClick={(e) => go(e, 'blog')}
                  className="hover:text-[#FFB300] transition-colors"
                >
                  Blog editorial
                </a>
              </li>
              <li>
                <a
                  href={PAGE_PATHS['preparar-consulta']}
                  onClick={(e) => go(e, 'preparar-consulta')}
                  className="font-semibold text-[#FFB300] hover:underline"
                >
                  Preparar consulta médica
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFB300]">
              Nota de cuidado y privacidad
            </h3>
            <p className="text-sm text-[#FCFBF7]/65 leading-relaxed">
              La información y las herramientas de este sitio tienen fines educativos y de acompañamiento entre pacientes. Tus síntomas, notas e historial se guardan exclusivamente en tu dispositivo y no sustituyen el criterio de tu ginecólogo o equipo médico tratante.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FCFBF7]/55">
          <p>© 2026 Endo sin filtro. Todos los derechos reservados.</p>
          <p className="font-display italic text-sm text-[#FFD54F]">
            Una chica con endo, miles de historias compartidas.
          </p>
        </div>
      </div>
    </footer>
  );
}
