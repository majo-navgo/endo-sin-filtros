import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { PAGE_PATHS, type PageId } from '../data/endoData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-endo', label: 'Qué es la Endo' },
  { id: 'historias', label: 'Historias' },
  { id: 'blog', label: 'Blog' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isOverlayHero = currentPage === 'inicio' && !scrolled && !menuOpen;

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`no-print z-40 transition-all duration-300 ${
          currentPage === 'inicio' ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        } ${
          isOverlayHero
            ? 'bg-transparent border-b border-transparent text-[#1B1915]'
            : 'bg-[#FCFBF7]/92 backdrop-blur-md border-b border-[#1B1915]/10 text-[#1B1915]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 min-h-20 py-2.5 flex items-center justify-between gap-6 lg:gap-8">
          {/* Brand lockup with requested subtitle phrase */}
          <a
            href={PAGE_PATHS.inicio}
            onClick={(e) => handleLinkClick(e, 'inicio')}
            className="text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB300] rounded-sm transition-colors text-[#1B1915]"
          >
            <span className="block font-display text-xl sm:text-2xl font-medium tracking-tight leading-none whitespace-nowrap">
              Endo sin filtro.
            </span>
            <span className="block text-[10px] sm:text-[11px] font-normal leading-tight mt-1 whitespace-nowrap text-[#5A5347]">
              Una chica con endo, miles de historias compartidas.
            </span>
          </a>

          {/* Single-line page tabs */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <a
                  key={link.id}
                  href={PAGE_PATHS[link.id]}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFB300] rounded-sm ${
                    isActive
                      ? 'text-[#1B1915] font-semibold'
                      : 'text-[#5A5347] hover:text-[#1B1915]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#FFB300] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Primary Yellow CTA + Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PAGE_PATHS['preparar-consulta']}
              onClick={(e) => handleLinkClick(e, 'preparar-consulta')}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1915] ${
                currentPage === 'preparar-consulta'
                  ? 'bg-[#1B1915] text-[#FFB300]'
                  : 'bg-[#FFB300] text-[#1B1915] hover:bg-[#EAA300] shadow-xs'
              }`}
            >
              Preparar consulta
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Abrir menú editorial"
              className="lg:hidden inline-flex items-center gap-2 px-3.5 h-10 rounded-md border border-[#1B1915]/20 bg-[#FFF8DC]/85 text-[#1B1915] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#FFB300] transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Menú</span>
            </button>
          </div>
        </div>
      </header>

      {/* Halcyon-inspired Full-Screen Editorial Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          className="no-print fixed inset-0 z-50 bg-[#1B1915] text-[#FCFBF7] flex flex-col justify-between px-6 sm:px-14 py-8 sm:py-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="block font-display text-xl font-medium text-[#FCFBF7]">
                Endo sin filtro.
              </span>
              <span className="block text-[11px] text-[#FFB300] mt-0.5">
                Una chica con endo, miles de historias compartidas.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#FCFBF7]/70 hover:text-[#FFB300] transition-colors cursor-pointer py-2 px-3"
            >
              <span>Cerrar</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav aria-label="Menú completo" className="my-auto">
            <ul className="space-y-2 sm:space-y-3">
              {[
                ...NAV_LINKS,
                { id: 'preparar-consulta' as PageId, label: 'Preparar consulta' },
              ].map((link, index) => {
                const isActive = currentPage === link.id;
                return (
                  <li
                    key={link.id}
                    className="animate-menu-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <a
                      href={PAGE_PATHS[link.id]}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`group flex items-baseline gap-4 font-display text-4xl sm:text-6xl font-light tracking-tight leading-[1.08] transition-colors ${
                        isActive
                          ? 'text-[#FFB300]'
                          : 'text-[#FCFBF7]/85 hover:text-[#FFB300]'
                      }`}
                    >
                      <span className="text-xs font-sans tracking-[0.2em] text-[#FFB300]/70 tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <span className="uppercase tracking-[0.2em] text-[#FCFBF7]/55">
              Comunidad y guía de endometriosis en amarillo
            </span>
            <a
              href={PAGE_PATHS['preparar-consulta']}
              onClick={(e) => handleLinkClick(e, 'preparar-consulta')}
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#FFB300] text-[#1B1915] font-semibold uppercase tracking-[0.12em] hover:bg-[#FFC425] transition-colors w-fit"
            >
              Crear ficha médica →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
