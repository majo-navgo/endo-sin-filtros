import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Search } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle, type PageId } from '../data/endoData';
import { EditorialImage } from './EditorialImage';

interface BlogPageProps {
  initialSlug?: string | null;
  onSelectSlug?: (slug: string | null) => void;
  onNavigate: (page: PageId) => void;
}

const BLOG_CATEGORIES: Array<'Todos' | BlogArticle['category']> = [
  'Todos',
  'Ciencia y Diagnóstico',
  'Nutrición e Inflamación',
  'Bienestar Emocional',
  'Derechos y Trabajo',
];

export function BlogPage({ initialSlug, onSelectSlug, onNavigate }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | BlogArticle['category']>(
    'Todos'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(() => {
    if (!initialSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === initialSlug) ?? null;
  });

  useEffect(() => {
    if (!initialSlug) {
      setActiveArticle(null);
      return;
    }
    const found = BLOG_ARTICLES.find((a) => a.slug === initialSlug) ?? null;
    setActiveArticle(found);
  }, [initialSlug]);

  const openArticle = (article: BlogArticle) => {
    setActiveArticle(article);
    onSelectSlug?.(article.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setActiveArticle(null);
    onSelectSlug?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    return (
      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
        <button
          type="button"
          onClick={closeArticle}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1B1915] border-b border-[#1B1915]/30 pb-1 hover:border-[#FFB300] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a todos los artículos
        </button>

        <article className="space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5347]">
              <span className="px-2.5 py-1 rounded-sm bg-[#FFB300] font-semibold text-[#1B1915]">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.35rem)] font-light leading-[1.08] tracking-[-0.025em] text-[#1B1915] [text-wrap:balance]">
              {activeArticle.title}
            </h1>

            <p className="text-lg text-[#5A5347] leading-relaxed">
              {activeArticle.subtitle}
            </p>

            <p className="text-sm text-[#5A5347] pt-1">
              Por <strong className="text-[#1B1915]">{activeArticle.author}</strong> —{' '}
              {activeArticle.authorRole}
            </p>
          </header>

          {activeArticle.image && (
            <div className="overflow-hidden border border-[#1B1915]/12 bg-[#FFF8DE]">
              <EditorialImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt ?? activeArticle.title}
                aspectClass="aspect-[16/9]"
              />
            </div>
          )}

          {/* Key Takeaways Box */}
          <div className="bg-[#FFF6D1] border-l-4 border-[#FFB300] border-y border-r border-y-[#1B1915]/10 border-r-[#1B1915]/10 p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#1B1915]">
              Puntos clave para recordar
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#1B1915]">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B77900] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 text-base sm:text-[17px] text-[#1B1915]/90 leading-[1.78]">
            {activeArticle.paragraphs.map((block, index) => (
              <div key={index} className="space-y-2">
                {block.heading && (
                  <h3 className="font-display text-2xl font-normal text-[#1B1915] pt-3">
                    {block.heading}
                  </h3>
                )}
                <p>{block.text}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Article Footer CTA */}
        <section className="bg-[#FFB300] border border-[#1B1915]/15 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915]">
              ¿Este artículo despertó dudas para tu médico?
            </h2>
            <p className="text-sm sm:text-base text-[#1B1915]/85">
              Anota tus preguntas y síntomas ahora mismo en tu ficha de preparación para consulta.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('preparar-consulta')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1B1915] text-[#FCFBF7] font-semibold text-sm hover:bg-[#322E27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Preparar consulta
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </main>
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = BLOG_ARTICLES.filter((article) => {
    const matchesCat =
      selectedCategory === 'Todos' || article.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.subtitle.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesSearch;
  });

  const featuredArticle =
    selectedCategory === 'Todos' && !normalizedQuery ? filteredArticles[0] : null;
  const gridArticles = featuredArticle ? filteredArticles.slice(1) : filteredArticles;

  return (
    <main>
      {/* Editorial Warm Yellow Header Band */}
      <section className="bg-endo-yellow-wash border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
            Blog · Diario Editorial Endo sin filtro
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.85rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#1B1915] max-w-3xl [text-wrap:balance]">
            Lecturas para entender tu cuerpo con calma y rigor.
          </h1>
          <p className="text-base sm:text-lg text-[#5A5347] leading-relaxed max-w-2xl">
            Artículos sobre diagnóstico, inflamación, suelo pélvico, salud mental y herramientas prácticas para la vida diaria con endometriosis.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-14 space-y-10">
        {/* Filter & Search Toolbar */}
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1B1915]/10">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFF6D1] border border-[#E7D8A2] rounded-lg w-fit">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFB300] text-[#1B1915] font-semibold shadow-2xs'
                      : 'text-[#5A5347] hover:text-[#1B1915]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#5A5347] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artículos..."
              aria-label="Buscar artículos del blog"
              className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white border border-[#1B1915]/15 text-sm text-[#1B1915] placeholder:text-[#8A8375] focus:outline-none focus:border-[#1B1915]"
            />
          </div>
        </section>

        {/* Featured Lead Article */}
        {featuredArticle && (
          <article className="group bg-[#FFF8DC] border border-[#1B1915]/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden">
              <EditorialImage
                src={featuredArticle.image ?? ''}
                alt={featuredArticle.imageAlt ?? featuredArticle.title}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full min-h-[260px] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5347]">
                  <span className="px-2.5 py-0.5 bg-[#FFB300] font-semibold text-[#1B1915] rounded-sm">
                    Destacado
                  </span>
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915] leading-snug">
                  {featuredArticle.title}
                </h2>

                <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                  {featuredArticle.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#1B1915]/10">
                <span className="text-xs text-[#5A5347]">{featuredArticle.date}</span>
                <button
                  type="button"
                  onClick={() => openArticle(featuredArticle)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#FFB300] text-[#1B1915] font-semibold text-sm hover:bg-[#EAA300] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Leer artículo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Article Cards Grid */}
        {gridArticles.length === 0 ? (
          <div className="bg-white border border-[#1B1915]/12 p-12 text-center space-y-3">
            <p className="font-display text-xl font-medium text-[#1B1915]">
              No encontramos artículos con ese filtro
            </p>
            <p className="text-sm text-[#5A5347]">
              Prueba borrando tu búsqueda o seleccionando otra categoría.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
              className="inline-flex items-center px-4 py-2 rounded-md bg-[#FFB300] text-[#1B1915] text-sm font-semibold cursor-pointer"
            >
              Ver todos los artículos
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gridArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group bg-white border border-[#1B1915]/12 overflow-hidden flex flex-col justify-between hover:border-[#FFB300] transition-colors"
              >
                {article.image ? (
                  <div className="overflow-hidden border-b border-[#1B1915]/10">
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt ?? article.title}
                      aspectClass="aspect-[16/9]"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : (
                  <div className="h-2.5 bg-[#FFB300]" aria-hidden="true" />
                )}

                <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5347]">
                      <span className="font-semibold uppercase tracking-[0.14em] text-[#9A6500]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-normal text-[#1B1915] leading-snug">
                      {!article.image && (
                        <span className="text-[#B77900] mr-2 tabular-nums">
                          0{idx + 1}.
                        </span>
                      )}
                      {article.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1B1915]/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#5A5347] truncate">{article.author}</span>
                    <button
                      type="button"
                      onClick={() => openArticle(article)}
                      aria-label={`Leer ${article.title}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1B1915] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Leer</span>
                      <span className="w-8 h-8 rounded-full border border-[#1B1915]/20 flex items-center justify-center group-hover:bg-[#FFB300] group-hover:border-[#FFB300] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
