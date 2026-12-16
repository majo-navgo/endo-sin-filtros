import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  FolderClock,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  BLEEDING_FLOW_OPTIONS,
  PAIN_CHARACTERISTICS,
  SUGGESTED_DOCTOR_QUESTIONS,
  SYMPTOM_CATEGORIES,
} from '../data/endoData';

interface ConsultPrepData {
  patientName: string;
  age: string;
  appointmentDate: string;
  doctorName: string;
  visitReason: string;
  cycleStatus: string;
  lastPeriodDate: string;
  bleedingFlow: string;
  currentMedications: string;
  selectedSymptoms: string[];
  customSymptoms: string[];
  painLevel: number;
  painFrequency: string;
  painCharacteristics: string[];
  incapacitatingDays: number;
  reliefOrTriggers: string;
  selectedQuestions: string[];
  customQuestions: string[];
  evolutionNotes: string;
  previousTreatments: string;
  personalNotes: string;
}

interface SavedConsultRecord {
  id: string;
  savedAt: string;
  label: string;
  data: ConsultPrepData;
}

const DRAFT_KEY = 'endo_sin_filtro_consult_draft_v1';
const SAVED_LIST_KEY = 'endo_sin_filtro_consult_saved_v1';

const DEFAULT_DATA: ConsultPrepData = {
  patientName: '',
  age: '',
  appointmentDate: new Date().toISOString().split('T')[0],
  doctorName: '',
  visitReason: 'Primera evaluación por sospecha de endometriosis',
  cycleStatus: 'Ciclo natural sin tratamiento hormonal',
  lastPeriodDate: '',
  bleedingFlow: 'Abundante (cambio < 2h)',
  currentMedications: '',
  selectedSymptoms: [
    'Dismenorrea severa (dolor intenso en la regla)',
    'Distensión abdominal severa ("endo belly")',
    'Fatiga crónica o agotamiento extremo',
  ],
  customSymptoms: [],
  painLevel: 7,
  painFrequency: 'Ovulación y regla',
  painCharacteristics: ['Cólico o retorcijón intenso', 'Irradiado a lumbares o piernas'],
  incapacitatingDays: 3,
  reliefOrTriggers: '',
  selectedQuestions: [SUGGESTED_DOCTOR_QUESTIONS[0], SUGGESTED_DOCTOR_QUESTIONS[1]],
  customQuestions: [],
  evolutionNotes: '',
  previousTreatments: '',
  personalNotes: '',
};

const VISIT_REASONS = [
  'Primera evaluación por sospecha de endometriosis',
  'Seguimiento de tratamiento actual',
  'Segunda opinión médica especializada',
  'Revisión post-quirúrgica',
  'Valoración de fertilidad / reserva ovárica',
];

const CYCLE_STATUSES = [
  'Ciclo natural sin tratamiento hormonal',
  'Anticonceptivo combinado o solo gestágenos',
  'DIU hormonal',
  'Tratamiento continuo sin regla',
  'Posmenopausia / menopausia inducida',
];

const PAIN_FREQUENCIES = [
  'Solo durante la regla',
  'Ovulación y regla',
  'Más de 15 días al mes',
  'Dolor diario continuo',
];

function getPainDescriptor(level: number): { label: string; detail: string } {
  if (level <= 3) {
    return { label: 'Leve', detail: 'Molestia perceptible que permite actividad habitual' };
  }
  if (level <= 6) {
    return { label: 'Moderado', detail: 'Interfiere parcialmente con la concentración o descanso' };
  }
  if (level <= 8) {
    return { label: 'Intenso', detail: 'Limita tareas cotidianas y requiere analgesia o reposo' };
  }
  return { label: 'Incapacitante', detail: 'Impide actividad normal, dormir o permanecer de pie' };
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function ConsultPrepPage() {
  const [formData, setFormData] = useState<ConsultPrepData>(() => {
    try {
      const stored = localStorage.getItem(DRAFT_KEY);
      if (stored) {
        return { ...DEFAULT_DATA, ...(JSON.parse(stored) as Partial<ConsultPrepData>) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_DATA;
  });

  const [savedRecords, setSavedRecords] = useState<SavedConsultRecord[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_LIST_KEY);
      return stored ? (JSON.parse(stored) as SavedConsultRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [newSymptomInput, setNewSymptomInput] = useState('');
  const [newQuestionInput, setNewQuestionInput] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    } catch {
      // ignore storage errors
    }
  }, [formData]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(savedRecords));
    } catch {
      // ignore storage errors
    }
  }, [savedRecords]);

  const showToast = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => {
      setFeedbackMessage((current) => (current === msg ? null : current));
    }, 3400);
  };

  const toggleSymptom = (symptom: string) => {
    setFormData((prev) => {
      const exists = prev.selectedSymptoms.includes(symptom);
      return {
        ...prev,
        selectedSymptoms: exists
          ? prev.selectedSymptoms.filter((s) => s !== symptom)
          : [...prev.selectedSymptoms, symptom],
      };
    });
  };

  const toggleCategoryAll = (symptoms: string[]) => {
    setFormData((prev) => {
      const allSelected = symptoms.every((s) => prev.selectedSymptoms.includes(s));
      if (allSelected) {
        return {
          ...prev,
          selectedSymptoms: prev.selectedSymptoms.filter((s) => !symptoms.includes(s)),
        };
      }
      const merged = Array.from(new Set([...prev.selectedSymptoms, ...symptoms]));
      return { ...prev, selectedSymptoms: merged };
    });
  };

  const togglePainCharacteristic = (item: string) => {
    setFormData((prev) => {
      const exists = prev.painCharacteristics.includes(item);
      return {
        ...prev,
        painCharacteristics: exists
          ? prev.painCharacteristics.filter((c) => c !== item)
          : [...prev.painCharacteristics, item],
      };
    });
  };

  const addCustomSymptom = () => {
    const trimmed = newSymptomInput.trim();
    if (!trimmed) return;
    if (!formData.customSymptoms.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        customSymptoms: [...prev.customSymptoms, trimmed],
      }));
    }
    setNewSymptomInput('');
  };

  const removeCustomSymptom = (symptom: string) => {
    setFormData((prev) => ({
      ...prev,
      customSymptoms: prev.customSymptoms.filter((s) => s !== symptom),
    }));
  };

  const toggleQuestion = (question: string) => {
    setFormData((prev) => {
      const exists = prev.selectedQuestions.includes(question);
      return {
        ...prev,
        selectedQuestions: exists
          ? prev.selectedQuestions.filter((q) => q !== question)
          : [...prev.selectedQuestions, question],
      };
    });
  };

  const addCustomQuestion = () => {
    const trimmed = newQuestionInput.trim();
    if (!trimmed) return;
    if (!formData.customQuestions.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        customQuestions: [...prev.customQuestions, trimmed],
      }));
    }
    setNewQuestionInput('');
  };

  const removeCustomQuestion = (question: string) => {
    setFormData((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.filter((q) => q !== question),
    }));
  };

  const allSymptoms = useMemo(
    () => [...formData.selectedSymptoms, ...formData.customSymptoms],
    [formData.selectedSymptoms, formData.customSymptoms]
  );

  const allQuestions = useMemo(
    () => [...formData.selectedQuestions, ...formData.customQuestions],
    [formData.selectedQuestions, formData.customQuestions]
  );

  const painDescriptor = getPainDescriptor(formData.painLevel);

  const buildPlainTextSummary = () => {
    const lines: string[] = [
      '====================================================',
      'ENDO SIN FILTRO — FICHA DE PREPARACIÓN PARA CONSULTA',
      '====================================================',
      '',
      `Paciente: ${formData.patientName.trim() || 'No especificado'}${
        formData.age.trim() ? ` (${formData.age.trim()} años)` : ''
      }`,
      `Fecha de consulta: ${formData.appointmentDate || 'No especificada'}`,
      `Especialista: ${formData.doctorName.trim() || 'Por confirmar'}`,
      `Motivo principal: ${formData.visitReason}`,
      `Situación hormonal / ciclo: ${formData.cycleStatus}`,
      `Última menstruación: ${formData.lastPeriodDate || 'No especificada'}`,
      `Patrón de sangrado: ${formData.bleedingFlow}`,
      `Medicación o suplementos actuales: ${
        formData.currentMedications.trim() || 'Ninguno especificado'
      }`,
      '',
      '--- ESCALA DE DOLOR E IMPACTO ---',
      `Dolor percibido (EVA 1-10): ${formData.painLevel}/10 (${painDescriptor.label})`,
      `Frecuencia: ${formData.painFrequency}`,
      `Días incapacitantes en el último mes: ${formData.incapacitatingDays} días`,
      ...(formData.painCharacteristics.length > 0
        ? [`Tipo de dolor: ${formData.painCharacteristics.join(', ')}`]
        : []),
      ...(formData.reliefOrTriggers.trim()
        ? [`Factores que alivian o empeoran: ${formData.reliefOrTriggers.trim()}`]
        : []),
      '',
      `--- SÍNTOMAS ACTUALES (${allSymptoms.length}) ---`,
      ...(allSymptoms.length > 0
        ? allSymptoms.map((s) => `• ${s}`)
        : ['• Ningún síntoma marcado']),
      '',
      '--- HISTORIA Y NOTAS CLÍNICAS ---',
      `Evolución desde última visita: ${
        formData.evolutionNotes.trim() || 'Sin anotaciones'
      }`,
      `Tratamientos / pruebas previas: ${
        formData.previousTreatments.trim() || 'Sin anotaciones'
      }`,
      `Notas personales adicionales: ${
        formData.personalNotes.trim() || 'Sin anotaciones'
      }`,
      '',
      `--- PREGUNTAS PARA EL/LA ESPECIALISTA (${allQuestions.length}) ---`,
      ...(allQuestions.length > 0
        ? allQuestions.map((q, idx) => `${idx + 1}. ${q}`)
        : ['1. Sin preguntas específicas añadidas']),
      '',
      'Generado en Endo sin filtro · Una chica con endo, miles de historias compartidas.',
    ];
    return lines.join('\n');
  };

  const buildPrintableHtmlDocument = () => {
    const patientLine = `${escapeHtml(formData.patientName.trim() || 'Por completar')}${
      formData.age.trim() ? ` · ${escapeHtml(formData.age.trim())} años` : ''
    }`;
    const symptomsList =
      allSymptoms.length > 0
        ? allSymptoms.map((s) => `<li>${escapeHtml(s)}</li>`).join('')
        : '<li>Ningún síntoma marcado</li>';
    const questionsList =
      allQuestions.length > 0
        ? allQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')
        : '<li>Sin preguntas añadidas</li>';
    const painTypes =
      formData.painCharacteristics.length > 0
        ? `<p><strong>Tipo de dolor:</strong> ${escapeHtml(formData.painCharacteristics.join(' · '))}</p>`
        : '';

    return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Ficha Clínica — Endo sin filtro</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1B1915; margin: 32px auto; max-width: 760px; padding: 0 20px; line-height: 1.5; }
  header { border-bottom: 3px solid #FFB300; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
  h1 { margin: 4px 0 0; font-size: 24px; }
  .eyebrow { font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #7A5000; font-weight: 700; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; background: #FFFDF6; border: 1px solid #E8DFC5; padding: 14px; border-radius: 8px; font-size: 13px; margin-bottom: 18px; }
  .metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; background: #FFF6D1; border: 1px solid #ECD589; padding: 12px; border-radius: 8px; text-align: center; margin-bottom: 18px; }
  .metric-val { font-size: 20px; font-weight: 700; display: block; }
  .metric-lbl { font-size: 11px; color: #5A5347; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #E5DEC9; padding-bottom: 4px; margin: 18px 0 10px; }
  ul, ol { padding-left: 20px; font-size: 13.5px; }
  li { margin-bottom: 4px; }
  p { font-size: 13.5px; margin: 6px 0; }
  footer { margin-top: 28px; padding-top: 10px; border-top: 1px solid #E5DEC9; font-size: 11px; color: #5A5347; }
  @media print { body { margin: 0; } }
</style>
</head>
<body>
  <header>
    <div>
      <div class="eyebrow">Endo sin filtro · Resumen para consulta médica</div>
      <h1>Ficha Clínica de Síntomas</h1>
    </div>
    <div style="font-size:12px;color:#5A5347;">Fecha: <strong>${escapeHtml(formData.appointmentDate || 'Sin fecha')}</strong></div>
  </header>

  <section class="grid">
    <div><strong>Paciente:</strong> ${patientLine}</div>
    <div><strong>Especialista:</strong> ${escapeHtml(formData.doctorName.trim() || 'Por confirmar')}</div>
    <div><strong>Motivo:</strong> ${escapeHtml(formData.visitReason)}</div>
    <div><strong>Ciclo / tratamiento:</strong> ${escapeHtml(formData.cycleStatus)}</div>
    <div><strong>Última regla:</strong> ${escapeHtml(formData.lastPeriodDate || 'No especificada')}</div>
    <div><strong>Sangrado:</strong> ${escapeHtml(formData.bleedingFlow)}</div>
    <div style="grid-column: span 2;"><strong>Medicación actual:</strong> ${escapeHtml(formData.currentMedications.trim() || 'Ninguna especificada')}</div>
  </section>

  <section class="metrics">
    <div><span class="metric-lbl">Dolor EVA</span><span class="metric-val">${formData.painLevel}/10 (${escapeHtml(painDescriptor.label)})</span></div>
    <div><span class="metric-lbl">Frecuencia</span><span class="metric-val" style="font-size:14px;margin-top:4px;">${escapeHtml(formData.painFrequency)}</span></div>
    <div><span class="metric-lbl">Días incapacitantes/mes</span><span class="metric-val">${formData.incapacitatingDays}</span></div>
  </section>

  ${painTypes}

  <h2>Síntomas reportados (${allSymptoms.length})</h2>
  <ul>${symptomsList}</ul>

  <h2>Notas e historial</h2>
  ${formData.reliefOrTriggers.trim() ? `<p><strong>Alivio / detonantes:</strong> ${escapeHtml(formData.reliefOrTriggers.trim())}</p>` : ''}
  ${formData.evolutionNotes.trim() ? `<p><strong>Evolución:</strong> ${escapeHtml(formData.evolutionNotes.trim())}</p>` : ''}
  ${formData.previousTreatments.trim() ? `<p><strong>Tratamientos / pruebas previas:</strong> ${escapeHtml(formData.previousTreatments.trim())}</p>` : ''}
  ${formData.personalNotes.trim() ? `<p><strong>Prioridades y notas personales:</strong> ${escapeHtml(formData.personalNotes.trim())}</p>` : ''}
  ${
    !formData.reliefOrTriggers.trim() &&
    !formData.evolutionNotes.trim() &&
    !formData.previousTreatments.trim() &&
    !formData.personalNotes.trim()
      ? '<p>Sin notas adicionales registradas.</p>'
      : ''
  }

  <h2>Preguntas para el especialista (${allQuestions.length})</h2>
  <ol>${questionsList}</ol>

  <footer>Generado en Endo sin filtro · Una chica con endo, miles de historias compartidas.</footer>
</body>
</html>`;
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadTxt = () => {
    const content = buildPlainTextSummary();
    triggerDownload(
      new Blob([content], { type: 'text/plain;charset=utf-8' }),
      `ficha-consulta-endo-${formData.appointmentDate || 'hoy'}.txt`
    );
    showToast('Ficha descargada en formato .txt');
  };

  const handleDownloadHtml = () => {
    const html = buildPrintableHtmlDocument();
    triggerDownload(
      new Blob([html], { type: 'text/html;charset=utf-8' }),
      `ficha-consulta-endo-${formData.appointmentDate || 'hoy'}.html`
    );
    showToast('Ficha imprimible descargada (.html)');
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary());
      showToast('Resumen copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar automáticamente; usa Descargar (.txt)');
    }
  };

  const handleSaveSnapshot = () => {
    const datePart = formData.appointmentDate || new Date().toISOString().split('T')[0];
    const doctorPart = formData.doctorName.trim() ? ` · ${formData.doctorName.trim()}` : '';
    const record: SavedConsultRecord = {
      id: `consult-${Date.now()}`,
      savedAt: new Date().toLocaleString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      label: `Consulta ${datePart}${doctorPart}`,
      data: formData,
    };
    setSavedRecords((prev) => [record, ...prev]);
    showToast('Ficha guardada en tu historial local');
  };

  const loadSnapshot = (record: SavedConsultRecord) => {
    setFormData({ ...DEFAULT_DATA, ...record.data });
    setShowSavedDrawer(false);
    showToast(`Ficha cargada: ${record.label}`);
  };

  const deleteSnapshot = (id: string) => {
    setSavedRecords((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setFormData({
      ...DEFAULT_DATA,
      selectedSymptoms: [],
      painCharacteristics: [],
      selectedQuestions: [],
      painLevel: 5,
      incapacitatingDays: 0,
    });
    setConfirmReset(false);
    showToast('Formulario limpiado');
  };

  return (
    <main>
      {/* Warm Yellow Header Strip (hidden in print) */}
      <section className="no-print bg-endo-yellow-wash border-b border-[#1B1915]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-14 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A6500]">
                Herramienta práctica para pacientes
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.6rem)] font-light leading-[1.06] tracking-[-0.025em] text-[#1B1915] [text-wrap:balance]">
                Prepara tu próxima consulta médica
              </h1>
              <p className="text-base text-[#5A5347] leading-relaxed">
                Marca todos los síntomas que sientes hoy, detalla tu dolor y sangrado, escribe tus notas y preguntas. Todo se guarda en tu dispositivo y puedes imprimirlo en PDF, descargarlo o copiarlo para tu médico.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowSavedDrawer((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md border border-[#1B1915]/20 bg-white text-sm font-medium text-[#1B1915] hover:bg-[#FFF6D1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FolderClock className="w-4 h-4" />
                Mis fichas ({savedRecords.length})
              </button>

              <button
                type="button"
                onClick={handleSaveSnapshot}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#1B1915]/20 bg-[#FFF3C4] text-sm font-semibold text-[#1B1915] hover:bg-[#FDECA2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Guardar ficha
              </button>

              <button
                type="button"
                onClick={handleDownloadHtml}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#1B1915]/20 bg-white text-sm font-semibold text-[#1B1915] hover:bg-[#FFF6D1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Descargar (.html)
              </button>

              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#1B1915]/20 bg-white text-sm font-semibold text-[#1B1915] hover:bg-[#FFF6D1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Descargar (.txt)
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#FFB300] text-[#1B1915] text-sm font-semibold hover:bg-[#EAA300] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Imprimir / PDF
              </button>
            </div>
          </div>

          {/* Status / Feedback Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 rounded-lg bg-[#FFB300]/18 border border-[#FFB300]/50 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-3 text-[#1B1915]">
              <span className="w-2 h-2 rounded-full bg-[#FFB300]" aria-hidden="true" />
              <span className="font-medium">
                {feedbackMessage
                  ? feedbackMessage
                  : 'Borrador guardado automáticamente en este dispositivo'}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B1915] hover:underline whitespace-nowrap cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Copiar texto
              </button>

              {confirmReset ? (
                <span className="inline-flex items-center gap-2 text-xs">
                  <span className="text-[#5A5347]">¿Vaciar todo?</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-semibold text-[#991B1B] hover:underline cursor-pointer"
                  >
                    Sí, limpiar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-[#5A5347] hover:underline cursor-pointer"
                  >
                    Cancelar
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#5A5347] hover:text-[#1B1915] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpiar todo
                </button>
              )}
            </div>
          </div>

          {/* Saved Consultations Drawer */}
          {showSavedDrawer && (
            <div className="bg-white border border-[#1B1915]/15 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-medium text-[#1B1915]">
                  Fichas guardadas localmente
                </h2>
                <button
                  type="button"
                  onClick={() => setShowSavedDrawer(false)}
                  aria-label="Cerrar historial"
                  className="p-1.5 text-[#5A5347] hover:text-[#1B1915] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {savedRecords.length === 0 ? (
                <p className="text-sm text-[#5A5347]">
                  Aún no has guardado una ficha fija. Pulsa “Guardar ficha” para conservar el registro de esta cita y compararlo en futuras revisiones.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {savedRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="border border-[#1B1915]/12 bg-[#FCFBF7] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#1B1915]">{rec.label}</p>
                        <p className="text-xs text-[#5A5347] mt-0.5">
                          Guardada: {rec.savedAt} ·{' '}
                          {rec.data.selectedSymptoms.length + rec.data.customSymptoms.length} síntomas
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1B1915]/10">
                        <button
                          type="button"
                          onClick={() => loadSnapshot(rec)}
                          className="text-xs font-semibold text-[#1B1915] hover:underline cursor-pointer"
                        >
                          Cargar en editor
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSnapshot(rec.id)}
                          aria-label={`Eliminar ${rec.label}`}
                          className="text-[#5A5347] hover:text-[#991B1B] cursor-pointer p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Main Two-Column Builder + Live Print-Ready Sheet */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Form Builder */}
          <div className="no-print lg:col-span-7 space-y-8">
            {/* Step 1: Context & Appointment Details */}
            <section className="bg-white border border-[#1B1915]/12 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                  Paso 01
                </span>
                <h2 className="font-display text-2xl font-normal text-[#1B1915]">
                  Datos de tu cita, ciclo y medicación
                </h2>
                <p className="text-sm text-[#5A5347]">
                  Todos los campos son opcionales; completa solo lo que quieras mostrar al especialista.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Nombre o iniciales
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, patientName: e.target.value }))
                    }
                    placeholder="Ej. María Gómez"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Edad
                  </label>
                  <input
                    type="number"
                    min={12}
                    max={95}
                    value={formData.age}
                    onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                    placeholder="Ej. 29"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Fecha de la consulta
                  </label>
                  <input
                    type="date"
                    value={formData.appointmentDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, appointmentDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Especialista / Centro médico
                  </label>
                  <input
                    type="text"
                    value={formData.doctorName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, doctorName: e.target.value }))
                    }
                    placeholder="Ej. Dra. Navarro — Unidad Endo"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Motivo principal de la visita
                  </label>
                  <select
                    value={formData.visitReason}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, visitReason: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  >
                    {VISIT_REASONS.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Situación del ciclo / tratamiento
                  </label>
                  <select
                    value={formData.cycleStatus}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, cycleStatus: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  >
                    {CYCLE_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Fecha de última menstruación (FUR)
                  </label>
                  <input
                    type="date"
                    value={formData.lastPeriodDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, lastPeriodDate: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                    Patrón de sangrado habitual
                  </label>
                  <select
                    value={formData.bleedingFlow}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, bleedingFlow: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  >
                    {BLEEDING_FLOW_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                  Medicación, analgésicos o suplementos actuales
                </label>
                <input
                  type="text"
                  value={formData.currentMedications}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, currentMedications: e.target.value }))
                  }
                  placeholder="Ej. Dienogest 2mg diario, naproxeno 550mg en brotes, magnesio..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                />
              </div>
            </section>

            {/* Step 2: Interactive Multi-Select Symptoms */}
            <section className="bg-white border border-[#1B1915]/12 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                    Paso 02
                  </span>
                  <h2 className="font-display text-2xl font-normal text-[#1B1915]">
                    Síntomas que sientes actualmente
                  </h2>
                  <p className="text-sm text-[#5A5347]">
                    Pulsa sobre cada síntoma que hayas notado en los últimos ciclos.
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1B1915] bg-[#FFB300] px-3 py-1 rounded-md tabular-nums">
                  {allSymptoms.length} seleccionados
                </span>
              </div>

              <div className="space-y-6">
                {SYMPTOM_CATEGORIES.map((category) => {
                  const allSelectedInCategory = category.symptoms.every((s) =>
                    formData.selectedSymptoms.includes(s)
                  );
                  return (
                    <div
                      key={category.id}
                      className="space-y-3 pt-5 border-t border-[#1B1915]/10 first:pt-0 first:border-t-0"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div>
                          <h3 className="text-base font-semibold text-[#1B1915]">
                            {category.title}
                          </h3>
                          <p className="text-xs text-[#5A5347]">{category.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCategoryAll(category.symptoms)}
                          className="text-xs font-semibold text-[#9A6500] hover:text-[#1B1915] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {allSelectedInCategory ? 'Quitar bloque' : 'Marcar bloque'}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.symptoms.map((symptom) => {
                          const active = formData.selectedSymptoms.includes(symptom);
                          return (
                            <button
                              key={symptom}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleSymptom(symptom)}
                              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer ${
                                active
                                  ? 'bg-[#FFB300] border-[#D99500] text-[#1B1915] font-semibold'
                                  : 'bg-[#FCFBF7] border-[#1B1915]/15 text-[#5A5347] hover:border-[#FFB300] hover:text-[#1B1915]'
                              }`}
                            >
                              <span
                                className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border shrink-0 ${
                                  active
                                    ? 'bg-[#1B1915] border-[#1B1915] text-[#FFB300]'
                                    : 'bg-white border-[#C8BFA8]'
                                }`}
                              >
                                {active && <Check className="w-3 h-3" />}
                              </span>
                              <span>{symptom}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Custom Symptoms */}
              <div className="pt-5 border-t border-[#1B1915]/10 space-y-3">
                <label className="block text-sm font-semibold text-[#1B1915]">
                  ¿Sientes algún otro síntoma que no esté en la lista?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSymptomInput}
                    onChange={(e) => setNewSymptomInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomSymptom();
                      }
                    }}
                    placeholder="Ej. Dolor en el hombro derecho durante la menstruación"
                    className="flex-1 px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                  <button
                    type="button"
                    onClick={addCustomSymptom}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1B1915] text-[#FFB300] text-sm font-semibold hover:bg-[#332F28] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Añadir
                  </button>
                </div>

                {formData.customSymptoms.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {formData.customSymptoms.map((custom) => (
                      <span
                        key={custom}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#FFF3C4] border border-[#E5B842] text-xs sm:text-sm font-medium text-[#1B1915]"
                      >
                        {custom}
                        <button
                          type="button"
                          onClick={() => removeCustomSymptom(custom)}
                          aria-label={`Quitar ${custom}`}
                          className="text-[#1B1915]/70 hover:text-[#1B1915] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Step 3: Pain Scale & Daily Impact */}
            <section className="bg-white border border-[#1B1915]/12 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                  Paso 03
                </span>
                <h2 className="font-display text-2xl font-normal text-[#1B1915]">
                  Escala de dolor, sensaciones e impacto mensual
                </h2>
                <p className="text-sm text-[#5A5347]">
                  Medir frecuencia, tipo de dolor y días de incapacidad ayuda al médico a valorar el impacto real.
                </p>
              </div>

              <div className="bg-[#FFF6D1] border border-[#E7D38C] p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="pain-slider" className="text-sm font-semibold text-[#1B1915]">
                    Intensidad máxima habitual del dolor (1 a 10)
                  </label>
                  <div className="text-right">
                    <span className="font-display text-2xl font-medium text-[#1B1915] tabular-nums">
                      {formData.painLevel}/10
                    </span>
                    <span className="ml-2 text-xs font-semibold text-[#1B1915] bg-[#FFB300] px-2.5 py-0.5 rounded-sm">
                      {painDescriptor.label}
                    </span>
                  </div>
                </div>

                <input
                  id="pain-slider"
                  type="range"
                  min={1}
                  max={10}
                  value={formData.painLevel}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, painLevel: Number(e.target.value) }))
                  }
                  className="w-full endo-slider"
                />

                <div className="flex justify-between text-xs text-[#5A5347] tabular-nums">
                  <span>1 · Muy leve</span>
                  <span>5 · Moderado</span>
                  <span>10 · Insoportable</span>
                </div>
                <p className="text-xs text-[#5A5347]">{painDescriptor.detail}</p>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-[#1B1915]">
                  Cómo describirías la sensación del dolor
                </label>
                <div className="flex flex-wrap gap-2">
                  {PAIN_CHARACTERISTICS.map((char) => {
                    const active = formData.painCharacteristics.includes(char);
                    return (
                      <button
                        key={char}
                        type="button"
                        aria-pressed={active}
                        onClick={() => togglePainCharacteristic(char)}
                        className={`px-3 py-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFB300] border-[#D99500] text-[#1B1915] font-semibold'
                            : 'bg-[#FCFBF7] border-[#1B1915]/15 text-[#5A5347] hover:text-[#1B1915]'
                        }`}
                      >
                        {char}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#1B1915]">
                    Frecuencia de tus síntomas
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {PAIN_FREQUENCIES.map((freq) => {
                      const active = formData.painFrequency === freq;
                      return (
                        <button
                          key={freq}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, painFrequency: freq }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-md text-sm border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#FFB300] border-[#D99500] text-[#1B1915] font-semibold'
                              : 'bg-[#FCFBF7] border-[#1B1915]/15 text-[#5A5347] hover:text-[#1B1915]'
                          }`}
                        >
                          {freq}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="incapacitating-days"
                      className="block text-xs font-semibold text-[#1B1915] mb-1.5"
                    >
                      Días incapacitantes en el último mes
                    </label>
                    <input
                      id="incapacitating-days"
                      type="number"
                      min={0}
                      max={31}
                      value={formData.incapacitatingDays}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          incapacitatingDays: Math.min(
                            31,
                            Math.max(0, Number(e.target.value) || 0)
                          ),
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] tabular-nums focus:outline-none focus:border-[#FFB300]"
                    />
                    <p className="text-xs text-[#5A5347] mt-1">
                      Días en que el dolor o fatiga te impidió trabajar, estudiar o salir.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                      ¿Qué te alivia o qué empeora los síntomas?
                    </label>
                    <textarea
                      rows={3}
                      value={formData.reliefOrTriggers}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, reliefOrTriggers: e.target.value }))
                      }
                      placeholder="Ej. Mejora un poco con calor local; empeora tras estar mucho tiempo sentada o comer ciertos alimentos..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Step 4: Questions for the Doctor */}
            <section className="bg-white border border-[#1B1915]/12 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                  Paso 04
                </span>
                <h2 className="font-display text-2xl font-normal text-[#1B1915]">
                  Preguntas para no olvidar en consulta
                </h2>
                <p className="text-sm text-[#5A5347]">
                  Selecciona las dudas que quieres resolver o añade tus propias preguntas.
                </p>
              </div>

              <div className="space-y-2.5">
                {SUGGESTED_DOCTOR_QUESTIONS.map((question) => {
                  const active = formData.selectedQuestions.includes(question);
                  return (
                    <button
                      key={question}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleQuestion(question)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FFF6D1] border-[#E5B842] text-[#1B1915]'
                          : 'bg-[#FCFBF7] border-[#1B1915]/15 text-[#5A5347] hover:text-[#1B1915]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border shrink-0 mt-0.5 ${
                          active
                            ? 'bg-[#FFB300] border-[#1B1915] text-[#1B1915]'
                            : 'bg-white border-[#C8BFA8]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-sm leading-relaxed">{question}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newQuestionInput}
                    onChange={(e) => setNewQuestionInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomQuestion();
                      }
                    }}
                    placeholder="Escribe tu propia pregunta para el especialista..."
                    className="flex-1 px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                  />
                  <button
                    type="button"
                    onClick={addCustomQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#1B1915] text-[#FFB300] text-sm font-semibold hover:bg-[#332F28] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Añadir
                  </button>
                </div>

                {formData.customQuestions.length > 0 && (
                  <div className="space-y-2">
                    {formData.customQuestions.map((q) => (
                      <div
                        key={q}
                        className="flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-md bg-[#FFF3C4] border border-[#E5B842] text-sm text-[#1B1915]"
                      >
                        <span>{q}</span>
                        <button
                          type="button"
                          onClick={() => removeCustomQuestion(q)}
                          aria-label="Eliminar pregunta"
                          className="text-[#1B1915]/70 hover:text-[#1B1915] cursor-pointer shrink-0 mt-0.5"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Step 5: Free Clinical Notes */}
            <section className="bg-white border border-[#1B1915]/12 p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6500]">
                  Paso 05
                </span>
                <h2 className="font-display text-2xl font-normal text-[#1B1915]">
                  Notas, evolución y tratamientos previos
                </h2>
                <p className="text-sm text-[#5A5347]">
                  Anota todo lo que quieras que tu médico lea de un vistazo.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                  Cambios o evolución desde tu última visita
                </label>
                <textarea
                  rows={3}
                  value={formData.evolutionNotes}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, evolutionNotes: e.target.value }))
                  }
                  placeholder="Ej. En los últimos tres meses el dolor lumbar empezó a aparecer también días antes de la regla..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                  Tratamientos, cirugías o pruebas que ya probaste
                </label>
                <textarea
                  rows={3}
                  value={formData.previousTreatments}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, previousTreatments: e.target.value }))
                  }
                  placeholder="Ej. Píldora combinada en 2024 (suspendida por migrañas); ecografía abdominal normal hace 6 meses..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B1915] mb-1.5">
                  Notas personales o prioridades para esta consulta
                </label>
                <textarea
                  rows={3}
                  value={formData.personalNotes}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, personalNotes: e.target.value }))
                  }
                  placeholder="Ej. Mi prioridad es controlar el dolor diario sin perder calidad de sueño y valorar fisioterapia..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FCFBF7] border border-[#1B1915]/18 text-sm text-[#1B1915] focus:outline-none focus:border-[#FFB300]"
                />
              </div>
            </section>
          </div>

          {/* Right Column: Live Clinical Sheet Preview & Print Target */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="print-sheet bg-white border border-[#1B1915]/18 p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="pb-4 border-b-2 border-[#FFB300] flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A6500]">
                    Endo sin filtro · Resumen para tu médico
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-[#1B1915] mt-0.5">
                    Ficha Clínica de Síntomas
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#5A5347] tabular-nums shrink-0">
                  {formData.appointmentDate || 'Sin fecha'}
                </span>
              </div>

              {/* Patient Quick Facts */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-[#FCFBF7] border border-[#1B1915]/10 p-4">
                <div>
                  <span className="text-[#5A5347] block">Paciente</span>
                  <span className="font-semibold text-[#1B1915]">
                    {formData.patientName.trim() || 'Por completar'}
                    {formData.age.trim() ? ` · ${formData.age.trim()} años` : ''}
                  </span>
                </div>
                <div>
                  <span className="text-[#5A5347] block">Especialista</span>
                  <span className="font-semibold text-[#1B1915]">
                    {formData.doctorName.trim() || 'Por confirmar'}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#5A5347] block">Motivo de consulta</span>
                  <span className="font-semibold text-[#1B1915]">{formData.visitReason}</span>
                </div>
                <div>
                  <span className="text-[#5A5347] block">Ciclo / tratamiento</span>
                  <span className="font-medium text-[#1B1915]">{formData.cycleStatus}</span>
                </div>
                <div>
                  <span className="text-[#5A5347] block">Sangrado / FUR</span>
                  <span className="font-medium text-[#1B1915]">
                    {formData.bleedingFlow}
                    {formData.lastPeriodDate ? ` (${formData.lastPeriodDate})` : ''}
                  </span>
                </div>
                {formData.currentMedications.trim() && (
                  <div className="col-span-2">
                    <span className="text-[#5A5347] block">Medicación actual</span>
                    <span className="font-medium text-[#1B1915]">
                      {formData.currentMedications.trim()}
                    </span>
                  </div>
                )}
              </div>

              {/* Pain Summary */}
              <div className="bg-[#FFF6D1] border border-[#E7D38C] p-4 grid grid-cols-3 gap-2 text-center">
                <div>
                  <span className="block text-[11px] text-[#5A5347]">Dolor máximo</span>
                  <span className="font-display text-lg font-medium text-[#1B1915] tabular-nums">
                    {formData.painLevel}/10
                  </span>
                  <span className="block text-[11px] font-semibold text-[#1B1915]">
                    {painDescriptor.label}
                  </span>
                </div>
                <div className="border-x border-[#E2C872] px-1">
                  <span className="block text-[11px] text-[#5A5347]">Frecuencia</span>
                  <span className="text-xs font-semibold text-[#1B1915] block mt-1 leading-tight">
                    {formData.painFrequency}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#5A5347]">Días de baja/mes</span>
                  <span className="font-display text-lg font-medium text-[#1B1915] tabular-nums">
                    {formData.incapacitatingDays}
                  </span>
                  <span className="block text-[11px] text-[#5A5347]">incapacitantes</span>
                </div>
              </div>

              {formData.painCharacteristics.length > 0 && (
                <div className="text-xs text-[#5A5347]">
                  <strong className="text-[#1B1915]">Sensación del dolor:</strong>{' '}
                  {formData.painCharacteristics.join(' · ')}
                </div>
              )}

              {/* Selected Symptoms */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1B1915]">
                  Síntomas reportados ({allSymptoms.length})
                </h3>
                {allSymptoms.length === 0 ? (
                  <p className="text-xs text-[#5A5347] italic">
                    Selecciona síntomas en el panel izquierdo para verlos aquí.
                  </p>
                ) : (
                  <ul className="space-y-1 text-xs text-[#1B1915] list-disc pl-4">
                    {allSymptoms.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Notes Preview */}
              {(formData.reliefOrTriggers.trim() ||
                formData.evolutionNotes.trim() ||
                formData.previousTreatments.trim() ||
                formData.personalNotes.trim()) && (
                <div className="space-y-2 pt-3 border-t border-[#1B1915]/10 text-xs">
                  <h3 className="font-semibold uppercase tracking-[0.12em] text-[#1B1915]">
                    Notas e historial
                  </h3>
                  {formData.reliefOrTriggers.trim() && (
                    <p className="text-[#5A5347]">
                      <strong className="text-[#1B1915]">Alivio / detonantes:</strong>{' '}
                      {formData.reliefOrTriggers.trim()}
                    </p>
                  )}
                  {formData.evolutionNotes.trim() && (
                    <p className="text-[#5A5347]">
                      <strong className="text-[#1B1915]">Evolución:</strong>{' '}
                      {formData.evolutionNotes.trim()}
                    </p>
                  )}
                  {formData.previousTreatments.trim() && (
                    <p className="text-[#5A5347]">
                      <strong className="text-[#1B1915]">Tratamientos previos:</strong>{' '}
                      {formData.previousTreatments.trim()}
                    </p>
                  )}
                  {formData.personalNotes.trim() && (
                    <p className="text-[#5A5347]">
                      <strong className="text-[#1B1915]">Prioridades / notas:</strong>{' '}
                      {formData.personalNotes.trim()}
                    </p>
                  )}
                </div>
              )}

              {/* Questions Preview */}
              {allQuestions.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-[#1B1915]/10 text-xs">
                  <h3 className="font-semibold uppercase tracking-[0.12em] text-[#1B1915]">
                    Preguntas para el especialista ({allQuestions.length})
                  </h3>
                  <ol className="space-y-1.5 text-[#1B1915] list-decimal pl-4">
                    {allQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Print/Download Buttons inside preview card */}
              <div className="no-print pt-4 border-t border-[#1B1915]/10 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#FFB300] text-[#1B1915] text-xs sm:text-sm font-semibold hover:bg-[#EAA300] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir / Guardar PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#1B1915]/18 bg-[#FCFBF7] text-[#1B1915] text-xs font-semibold hover:bg-[#FFF6D1] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Descargar (.html)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#1B1915]/18 bg-white text-[#1B1915] text-xs font-semibold hover:bg-[#FFF6D1] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar (.txt)
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
