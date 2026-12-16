import { useEffect, useState, type FormEvent } from 'react';
import { Heart, PenLine, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { IMAGES, INITIAL_STORIES, type PageId, type StoryItem } from '../data/endoData';
import { EditorialImage } from './EditorialImage';

interface StoriesPageProps {
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: Array<'Todas' | StoryItem['category']> = [
  'Todas',
  'Diagnóstico tardío',
  'Cirugía y recuperación',
  'Vida diaria',
  'Salud mental',
];

const STORIES_STORAGE_KEY = 'endo_sin_filtro_stories_v1';
const EMPATHY_STORAGE_KEY = 'endo_sin_filtro_empathy_v1';

export function StoriesPage({ onNavigate }: StoriesPageProps) {
  const [stories, setStories] = useState<StoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORIES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoryItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_STORIES;
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(EMPATHY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<'Todas' | StoryItem['category']>('Todas');
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [showComposeForm, setShowComposeForm] = useState(false);

  // Compose form state
  const [author, setAuthor] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [yearsToDiagnosis, setYearsToDiagnosis] = useState('');
  const [category, setCategory] = useState<StoryItem['category']>('Vida diaria');
  const [title, setTitle] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(stories));
    } catch {
      // ignore storage errors
    }
  }, [stories]);

  useEffect(() => {
    try {
      localStorage.setItem(EMPATHY_STORAGE_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore storage errors
    }
  }, [likedIds]);

  const toggleEmpathy = (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setStories((prev) =>
      prev.map((story) =>
        story.id === id
          ? {
              ...story,
              empathyCount: Math.max(0, story.empathyCount + (alreadyLiked ? -1 : 1)),
            }
          : story
      )
    );
    if (selectedStory && selectedStory.id === id) {
      setSelectedStory((prev) =>
        prev
          ? {
              ...prev,
              empathyCount: Math.max(0, prev.empathyCount + (alreadyLiked ? -1 : 1)),
            }
          : null
      );
    }
  };

  const handlePublishStory = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!author.trim() || !title.trim() || bodyText.trim().length < 30) {
      setFormError(
        'Por favor escribe tu nombre o alias, un título y al menos un breve párrafo con tu experiencia.'
      );
      return;
    }

    const paragraphs = bodyText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newStory: StoryItem = {
      id: `story-${Date.now()}`,
      author: author.trim(),
      age: Number(age) > 0 ? Number(age) : 28,
      city: city.trim() || 'Comunidad',
      yearsToDiagnosis: yearsToDiagnosis.trim() || 'En camino al diagnóstico',
      category,
      title: title.trim(),
      excerpt: paragraphs[0].slice(0, 165) + (paragraphs[0].length > 165 ? '...' : ''),
      body: paragraphs,
      empathyCount: 1,
      dateLabel: 'Hoy',
    };

    setStories((prev) => [newStory, ...prev]);
    setLikedIds((prev) => [...prev, newStory.id]);
    setAuthor('');
    setAge('');
    setCity('');
    setYearsToDiagnosis('');
    setTitle('');
    setBodyText('');
    setFormSuccess(true);
    setActiveCategory('Todas');

    setTimeout(() => {
      setFormSuccess(false);
      setShowComposeForm(false);
    }, 1800);
  };

  const filteredStories =
    activeCategory === 'Todas'
      ? stories
      : stories.filter((story) => story.category === activeCategory);

  return (
    <main>
      {/* Warm Yellow Header Section */}
      <section className="bg-endo-yellow-wash border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
              Comunidad Endo sin filtro
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#1B1915] [text-wrap:balance]">
              Una chica con endo, miles de historias compartidas.
            </h1>
            <p className="text-base sm:text-lg text-[#5A5347] leading-relaxed">
              Escuchar cómo otra mujer puso palabras a lo que llevas años sintiendo alivia la carga. Lee relatos reales o suma tu propia historia para acompañar a quien acaba de empezar este camino.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setShowComposeForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FFB300] text-[#1B1915] font-semibold text-sm sm:text-base hover:bg-[#EAA300] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PenLine className="w-4 h-4" />
                {showComposeForm ? 'Cerrar formulario' : 'Compartir mi historia'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('preparar-consulta')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#1B1915]/20 bg-white text-[#1B1915] font-medium text-sm sm:text-base hover:bg-[#FFF6D1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Preparar consulta
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#1B1915]/12 bg-[#FFF8DE]">
              <EditorialImage
                src={IMAGES.heroWarmth}
                alt="Mujer descansando junto a una ventana soleada con una taza de infusión y flores amarillas de mimosa"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-14 space-y-10">

      {/* Compose Story Form */}
      {showComposeForm && (
        <section className="rounded-2xl bg-[#FFF8DE] border border-[#ECE0B8] p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#1B1915]">
                Comparte tu historia sin filtros
              </h2>
              <p className="text-sm text-[#5C574E]">
                Tu testimonio se guarda en tu navegador y aparece inmediatamente en el muro comunitario.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowComposeForm(false)}
              aria-label="Cerrar formulario"
              className="p-2 rounded-lg text-[#5C574E] hover:text-[#1B1915] hover:bg-[#FEF0B8] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {formSuccess ? (
            <div className="rounded-xl bg-white border border-[#E8E1CF] p-6 flex items-center gap-3 text-[#1B1915]">
              <CheckCircle2 className="w-5 h-5 text-[#D99500] shrink-0" />
              <p className="font-medium">
                Gracias por compartir tu voz. Tu historia ya forma parte de este espacio.
              </p>
            </div>
          ) : (
            <form onSubmit={handlePublishStory} className="space-y-4">
              {formError && (
                <p className="text-sm font-medium text-[#991B1B] bg-[#FEE2E2] px-4 py-2.5 rounded-lg">
                  {formError}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Nombre o alias *
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ej. Andrea L."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Edad
                  </label>
                  <input
                    type="number"
                    min={14}
                    max={90}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Ej. 30"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Ciudad / País
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ej. Valencia"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Etapa o tema
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as StoryItem['category'])}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  >
                    <option value="Diagnóstico tardío">Diagnóstico tardío</option>
                    <option value="Cirugía y recuperación">Cirugía y recuperación</option>
                    <option value="Vida diaria">Vida diaria</option>
                    <option value="Salud mental">Salud mental</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Título de tu historia *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Resume lo que te gustaría decirle a otra chica"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Tiempo hasta diagnóstico
                  </label>
                  <input
                    type="text"
                    value={yearsToDiagnosis}
                    onChange={(e) => setYearsToDiagnosis(e.target.value)}
                    placeholder="Ej. 8 años hasta el diagnóstico"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                  Tu relato *
                </label>
                <textarea
                  rows={4}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Cuéntanos cómo empezó todo, qué te ayudó o qué te habría gustado escuchar antes..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DCD2BA] text-sm text-[#1B1915] focus:outline-none focus:border-[#1B1915]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowComposeForm(false)}
                  className="px-4 py-2.5 rounded-lg border border-[#D9CFBA] bg-white text-sm font-medium text-[#1B1915] hover:bg-[#F5F0E2] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#1B1915] text-[#FFB300] text-sm font-semibold hover:bg-[#322E27] cursor-pointer"
                >
                  Publicar historia
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Filter Bar */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFF6D1] border border-[#E7D8A2] rounded-lg w-fit">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FFB300] text-[#1B1915] font-semibold'
                    : 'text-[#5A5347] hover:text-[#1B1915]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredStories.map((story) => {
            const liked = likedIds.includes(story.id);
            return (
              <article
                key={story.id}
                className="bg-white border border-[#1B1915]/12 p-7 flex flex-col justify-between gap-6 hover:border-[#FFB300] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5347]">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#9A6500]">
                      {story.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{story.yearsToDiagnosis}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.dateLabel}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-normal text-[#1B1915] leading-snug">
                    {story.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5A5347] leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1B1915]/10 flex items-center justify-between gap-4">
                  <div className="text-xs sm:text-sm text-[#5A5347]">
                    <span className="font-semibold text-[#1B1915]">{story.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{story.age} años</span>
                    <span aria-hidden="true"> · </span>
                    <span>{story.city}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleEmpathy(story.id)}
                      aria-pressed={liked}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        liked
                          ? 'bg-[#FFF3C4] border-[#FFB300] text-[#1B1915]'
                          : 'bg-[#FCFBF7] border-[#1B1915]/15 text-[#5A5347] hover:text-[#1B1915]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          liked ? 'fill-[#FFB300] text-[#1B1915]' : ''
                        }`}
                      />
                      <span className="tabular-nums">{story.empathyCount}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedStory(story)}
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1B1915] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Leer más →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      </div>

      {/* Full Story Reader Modal */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 bg-[#1B1915]/50 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="bg-[#FCFBF7] border border-[#E8E1CF] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-9 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#5C574E]">
                  <span className="font-semibold text-[#1B1915]">{selectedStory.category}</span>
                  {' · '}
                  {selectedStory.yearsToDiagnosis}
                </p>
                <h2
                  id="story-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1915] leading-snug"
                >
                  {selectedStory.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                aria-label="Cerrar historia"
                className="p-2 rounded-lg border border-[#E8E1CF] bg-white text-[#1B1915] hover:bg-[#FFF8DE] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-base text-[#1B1915]/90 leading-relaxed">
              {selectedStory.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-[#E8E1CF] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#5C574E]">
                Escrito por <strong className="text-[#1B1915]">{selectedStory.author}</strong> ·{' '}
                {selectedStory.age} años · {selectedStory.city}
              </p>

              <button
                type="button"
                onClick={() => toggleEmpathy(selectedStory.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                  likedIds.includes(selectedStory.id)
                    ? 'bg-[#FFB300] border-[#D99500] text-[#1B1915]'
                    : 'bg-white border-[#E8E1CF] text-[#1B1915] hover:bg-[#FFF8DE]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    likedIds.includes(selectedStory.id) ? 'fill-[#1B1915]' : ''
                  }`}
                />
                Me sentí identificada ({selectedStory.empathyCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
