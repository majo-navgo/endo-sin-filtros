import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { IMAGES, SYMPTOM_CATEGORIES, type PageId } from '../data/endoData';
import { EditorialImage } from './EditorialImage';

interface AboutEndoPageProps {
  onNavigate: (page: PageId) => void;
}

const MYTHS_DATA = [
  {
    id: 'pain',
    myth: '“Es normal que la regla duela tanto que no puedas ir a trabajar o estudiar.”',
    reality:
      'Una molestia leve puede ser común, pero el dolor que te obliga a faltar a tu rutina, provoca vómitos, desmayos o no cede con analgésicos habituales jamás debe normalizarse.',
  },
  {
    id: 'ultrasound',
    myth: '“Si tu ecografía básica salió limpia, seguro que no tienes endometriosis.”',
    reality:
      'Las lesiones superficiales o adherencias profundas pueden pasar inadvertidas en una ecografía rutinaria. Se requiere ecografía transvaginal con protocolo de endometriosis o resonancia interpretada por especialistas.',
  },
  {
    id: 'pregnancy',
    myth: '“Cuando te quedes embarazada se te curará por completo.”',
    reality:
      'El embarazo puede pausar temporalmente los síntomas en algunas mujeres por los cambios hormonales, pero no cura ni elimina las lesiones endometriósicas.',
  },
  {
    id: 'age',
    myth: '“Eres demasiado joven para tener endometriosis.”',
    reality:
      'Los primeros síntomas aparecen con frecuencia desde la adolescencia. Retrasar la escucha médica en chicas jóvenes prolonga años de dolor innecesario.',
  },
];

export function AboutEndoPage({ onNavigate }: AboutEndoPageProps) {
  const [selectedMythIndex, setSelectedMythIndex] = useState(0);

  return (
    <main>
      {/* Warm Yellow Header Split */}
      <section className="bg-endo-yellow-wash border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
              Guía clara de salud pélvica
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#1B1915] [text-wrap:balance]">
              ¿Qué es realmente la endometriosis?
            </h1>
            <p className="text-base sm:text-lg text-[#5A5347] leading-relaxed">
              La endometriosis es una enfermedad inflamatoria crónica y sistémica en la que tejido similar al endometrio crece fuera del útero. Cada ciclo —e incluso fuera de la menstruación— este tejido genera inflamación, adherencias, quistes y dolor que afecta múltiples órganos.
            </p>
            <div className="border-l-4 border-[#FFB300] bg-[#FFF6D1] p-5 text-sm sm:text-base text-[#1B1915] leading-relaxed">
              <strong className="font-semibold">No es “solo un dolor de regla”.</strong> Puede comprometer ovarios, trompas, intestino, vejiga, ligamentos pélvicos y el sistema nervioso del dolor.
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#1B1915]/12 bg-[#FFF8DE]">
              <EditorialImage
                src={IMAGES.aboutBotanical}
                alt="Flores amarillas de manzanilla y craspedia en florero cerámico sobre piedra cálida"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-16">
        {/* Symptoms across systems */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
              Mapa de señales
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-light text-[#1B1915]">
              Síntomas frecuentes que van más allá del útero
            </h2>
            <p className="text-base text-[#5A5347]">
              Muchas mujeres tardan años en conectar su hinchazón abdominal, la fatiga o el dolor lumbar con la endometriosis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1B1915]/12">
            {SYMPTOM_CATEGORIES.map((category, index) => (
              <div
                key={category.id}
                className={`p-7 border-r border-b border-[#1B1915]/12 ${
                  index === 0 ? 'bg-[#FFF9E3]' : 'bg-white'
                } space-y-4`}
              >
                <div className="space-y-1">
                  <p className="font-display text-2xl font-light text-[#FFB300] tabular-nums">
                    0{index + 1}
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#1B1915]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#5A5347]">{category.description}</p>
                </div>
                <ul className="space-y-2 text-sm text-[#1B1915]">
                  {category.symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D99500] shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Myths vs Reality */}
        <section className="bg-[#FFF8DC] border border-[#1B1915]/12 p-7 sm:p-10 md:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
              Evidencia vs. mitos
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-[#1B1915]">
              Mitos frecuentes frente a la realidad clínica
            </h2>
            <p className="text-base text-[#5A5347]">
              Selecciona una frase que quizá hayas escuchado en consulta para ver qué dice la evidencia actual.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {MYTHS_DATA.map((item, idx) => {
                const active = idx === selectedMythIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMythIndex(idx)}
                    className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFB300] border-[#D99500] text-[#1B1915] font-semibold'
                        : 'bg-white border-[#1B1915]/12 text-[#5A5347] hover:text-[#1B1915] hover:border-[#FFB300]'
                    }`}
                  >
                    <span className="text-sm leading-snug block">{item.myth}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white border border-[#1B1915]/12 p-7 sm:p-9 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B1915] bg-[#FFB300]/30 px-3 py-1 rounded-sm">
                <AlertCircle className="w-4 h-4 text-[#9A6500]" />
                <span>Realidad basada en evidencia</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-normal text-[#1B1915]">
                {MYTHS_DATA[selectedMythIndex].myth}
              </h3>
              <p className="text-base text-[#5A5347] leading-relaxed">
                {MYTHS_DATA[selectedMythIndex].reality}
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#FFB300] border border-[#1B1915]/15 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1B1915]">
              ¿Te reconoces en varios de estos síntomas?
            </h2>
            <p className="text-base text-[#1B1915]/85">
              Regístralos en nuestra guía interactiva y descarga o imprime tu resumen clínico para tu próxima cita médica.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('preparar-consulta')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1B1915] text-[#FCFBF7] font-semibold text-base hover:bg-[#322E27] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            Preparar mi consulta
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </main>
  );
}
