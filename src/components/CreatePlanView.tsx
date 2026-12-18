import React, { useState } from 'react';
import { DifficultyLevel, PlanCategory, Viewpoint } from '../types';

interface CreatePlanViewProps {
  viewpoints: Viewpoint[];
  onCreatePlan: (payload: {
    viewpointId: string;
    customViewpointName?: string;
    customZone?: string;
    title: string;
    date: string;
    time: string;
    category: PlanCategory;
    difficulty: DifficultyLevel;
    maxAttendees: number;
    description: string;
    toBring: string;
  }) => void;
  onCancel: () => void;
}

export const CreatePlanView: React.FC<CreatePlanViewProps> = ({
  viewpoints,
  onCreatePlan,
  onCancel,
}) => {
  const [selectedViewpointId, setSelectedViewpointId] = useState(
    viewpoints[0]?.id ?? 'custom'
  );
  const [customViewpointName, setCustomViewpointName] = useState('');
  const [customZone, setCustomZone] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-18');
  const [time, setTime] = useState('18:30');
  const [category, setCategory] = useState<PlanCategory>('Atardecer');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Fácil');
  const [maxAttendees, setMaxAttendees] = useState(6);
  const [description, setDescription] = useState('');
  const [toBring, setToBring] = useState('Mantita, termo caliente, cámara');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedViewpointId === 'custom' && !customViewpointName.trim()) {
      setErrorMsg('Escribe el nombre del nuevo mirador.');
      return;
    }
    if (!title.trim()) {
      setErrorMsg('Añade un título corto para tu quedada.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Describe brevemente el plan para que la gente se anime.');
      return;
    }
    setErrorMsg('');
    onCreatePlan({
      viewpointId: selectedViewpointId,
      customViewpointName:
        selectedViewpointId === 'custom' ? customViewpointName.trim() : undefined,
      customZone:
        selectedViewpointId === 'custom'
          ? customZone.trim() || 'Mi zona'
          : undefined,
      title: title.trim(),
      date,
      time,
      category,
      difficulty,
      maxAttendees,
      description: description.trim(),
      toBring: toBring.trim() || 'Algo de abrigo y buen ánimo',
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="font-pixel text-xl sm:text-2xl text-[#e0f2fe]">
          Crear nueva quedada
        </h1>
        <p className="font-clean text-sm sm:text-[15px] text-[#93b4d8]">
          Propón un mirador, fija la hora y abre automáticamente una sala de chat para coordinaros.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="pixel-window p-5 sm:p-6 space-y-5">
        {errorMsg && (
          <div
            role="alert"
            className="p-3 bg-[#0a0e17] border-2 border-[#fbbf24] text-base md:text-sm font-clean text-[#fde68a]"
          >
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="viewpoint-select"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Mirador
            </label>
            <select
              id="viewpoint-select"
              value={selectedViewpointId}
              onChange={(e) => setSelectedViewpointId(e.target.value)}
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
            >
              {viewpoints.map((vp) => (
                <option key={vp.id} value={vp.id}>
                  {vp.name} ({vp.zone} · {vp.distanceKm.toFixed(1)} km)
                </option>
              ))}
              <option value="custom">+ Añadir otro mirador cercano</option>
            </select>
          </div>

          {selectedViewpointId === 'custom' && (
            <>
              <div className="space-y-1.5">
                <label
                  htmlFor="custom-vp-name"
                  className="block font-pixel text-xs text-[#81d4fa]"
                >
                  Nombre del mirador
                </label>
                <input
                  id="custom-vp-name"
                  type="text"
                  value={customViewpointName}
                  onChange={(e) => setCustomViewpointName(e.target.value)}
                  placeholder="Ej. Mirador dels Pins"
                  className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="custom-vp-zone"
                  className="block font-pixel text-xs text-[#81d4fa]"
                >
                  Zona o barrio
                </label>
                <input
                  id="custom-vp-zone"
                  type="text"
                  value={customZone}
                  onChange={(e) => setCustomZone(e.target.value)}
                  placeholder="Ej. Horta-Guinardó"
                  className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
                />
              </div>
            </>
          )}

          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="plan-title"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Título del plan
            </label>
            <input
              id="plan-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Café caliente y estrellas fugaces"
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="plan-date"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Fecha
            </label>
            <input
              id="plan-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="plan-time"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Hora de encuentro
            </label>
            <input
              id="plan-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="plan-category"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Momento del día
            </label>
            <select
              id="plan-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as PlanCategory)}
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
            >
              <option value="Atardecer">Atardecer</option>
              <option value="Nocturno">Nocturno</option>
              <option value="Amanecer">Amanecer</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="plan-difficulty"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Dificultad de acceso
            </label>
            <select
              id="plan-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
            >
              <option value="Fácil">Fácil (paseo suave)</option>
              <option value="Media">Media (cuesta moderada)</option>
              <option value="Exigente">Exigente (sendero largo)</option>
            </select>
          </div>

          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="plan-max"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Límite de personas: <span className="text-[#4fc3f7] tabular-nums">{maxAttendees} plazas</span>
            </label>
            <input
              id="plan-max"
              type="range"
              min={2}
              max={20}
              value={maxAttendees}
              onChange={(e) => setMaxAttendees(Number(e.target.value))}
              className="w-full accent-[#4fc3f7] h-2 bg-[#0d1424] cursor-pointer"
            />
            <div className="flex justify-between text-xs font-clean text-[#93b4d8] tabular-nums">
              <span>2 personas</span>
              <span>10 personas</span>
              <span>20 personas</span>
            </div>
          </div>

          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="plan-description"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Descripción del plan
            </label>
            <textarea
              id="plan-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Cuenta dónde os encontráis, el ritmo de subida y el ambiente de la quedada..."
              className="pixel-input w-full px-3 py-2.5 text-base md:text-sm font-clean leading-relaxed"
            />
          </div>

          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="plan-bring"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Qué llevar
            </label>
            <input
              id="plan-bring"
              type="text"
              value={toBring}
              onChange={(e) => setToBring(e.target.value)}
              placeholder="Ej. Mantita, café, cámara, frontal..."
              className="pixel-input w-full min-h-[44px] px-3 py-2 text-base md:text-sm font-clean"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="pixel-btn-secondary min-h-[44px] px-5 py-2.5 text-xs whitespace-nowrap"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="pixel-btn min-h-[44px] px-6 py-2.5 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold whitespace-nowrap"
          >
            Publicar quedada
          </button>
        </div>
      </form>
    </div>
  );
};
