import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  MessageSquare,
  Plus,
  Search,
} from 'lucide-react';
import { FilterOption, MeetupPlan } from '../types';
import { PixelAvatar, PixelSkylineBanner } from './PixelArt';

interface ExploreViewProps {
  plans: MeetupPlan[];
  currentUserId: string;
  savedPlanIds: string[];
  forceMobileLayout?: boolean;
  onToggleJoin: (planId: string) => void;
  onToggleSave: (planId: string) => void;
  onOpenChat: (planId: string) => void;
  onGoToCreate: () => void;
}

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'atardecer', label: 'Atardecer' },
  { id: 'nocturno', label: 'Nocturno' },
  { id: 'cerca', label: 'Cerca de mí' },
  { id: 'hoy', label: 'Hoy' },
];

export const ExploreView: React.FC<ExploreViewProps> = ({
  plans,
  currentUserId,
  savedPlanIds,
  forceMobileLayout = false,
  onToggleJoin,
  onToggleSave,
  onOpenChat,
  onGoToCreate,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlans = useMemo(() => {
    return plans.filter((plan) => {
      if (activeFilter === 'atardecer' && plan.category !== 'Atardecer') {
        return false;
      }
      if (activeFilter === 'nocturno' && plan.category !== 'Nocturno') {
        return false;
      }
      if (activeFilter === 'cerca' && plan.distanceKm > 3.5) {
        return false;
      }
      if (activeFilter === 'hoy' && !plan.isToday && plan.dateLabel !== 'Hoy') {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matches =
          plan.viewpointName.toLowerCase().includes(q) ||
          plan.zone.toLowerCase().includes(q) ||
          plan.title.toLowerCase().includes(q) ||
          plan.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [plans, activeFilter, searchQuery]);

  return (
    <div className="space-y-5">
      {/* Cozy Twilight Pixel Art Hero Banner */}
      <section className="pixel-window overflow-hidden">
        <PixelSkylineBanner />
        <div
          className={`p-4 sm:p-6 flex flex-col ${
            forceMobileLayout ? '' : 'lg:flex-row lg:items-center lg:justify-between'
          } gap-4 border-t-2 border-[#2d4270] bg-[#1a2642]`}
        >
          <div className="space-y-1.5 max-w-2xl">
            <h1
              className={`font-pixel ${
                forceMobileLayout ? 'text-lg' : 'text-lg sm:text-2xl'
              } text-[#e0f2fe] text-balance leading-snug`}
            >
              Miradores y quedadas bajo las estrellas
            </h1>
            <p className="font-clean text-sm sm:text-[15px] text-[#93b4d8] leading-relaxed">
              Únete a grupos cercanos para ver el atardecer, compartir un termo caliente o buscar constelaciones desde lo alto de tu ciudad.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onGoToCreate}
              className={`pixel-btn min-h-[44px] px-5 py-2.5 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap ${
                forceMobileLayout ? 'w-full' : 'w-full sm:w-auto'
              }`}
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Crear quedada</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Search */}
      <section
        className={`flex flex-col ${
          forceMobileLayout ? '' : 'lg:flex-row lg:items-center'
        } justify-between gap-3`}
      >
        <div
          className={`flex items-center gap-2 ${
            forceMobileLayout
              ? 'flex-nowrap overflow-x-auto no-scrollbar pb-1'
              : 'flex-nowrap overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0'
          }`}
          role="group"
          aria-label="Filtros rápidos"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[44px] px-3.5 py-2 font-pixel text-xs border-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#4fc3f7] ${
                  isActive
                    ? 'bg-[#4fc3f7] text-[#0a0e17] border-[#0b2239] shadow-[0_3px_0_0_#0b2239]'
                    : 'bg-[#111a2e] text-[#e0f2fe] border-[#2d4270] hover:border-[#4fc3f7] hover:text-[#81d4fa]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div
          className={`relative w-full ${
            forceMobileLayout ? '' : 'lg:w-72'
          } shrink-0`}
        >
          <Search
            className="w-4 h-4 text-[#93b4d8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar mirador o barrio..."
            aria-label="Buscar mirador o barrio"
            className="pixel-input w-full min-h-[44px] pl-9 pr-3 py-2 text-base md:text-sm font-clean placeholder:text-[#7a97bd]"
          />
        </div>
      </section>

      {/* Plans Feed */}
      {filteredPlans.length === 0 ? (
        <div className="pixel-window p-6 sm:p-8 text-center space-y-4">
          <p className="font-pixel text-base text-[#81d4fa]">
            No hay planes con ese filtro
          </p>
          <p className="font-clean text-sm text-[#93b4d8] max-w-md mx-auto">
            Prueba a mostrar todos los miradores o anímate a abrir tú mismo la próxima quedada.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setActiveFilter('todos');
                setSearchQuery('');
              }}
              className="pixel-btn-secondary min-h-[44px] px-4 py-2 text-xs whitespace-nowrap"
            >
              Ver todos los planes
            </button>
            <button
              type="button"
              onClick={onGoToCreate}
              className="pixel-btn min-h-[44px] px-4 py-2 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold whitespace-nowrap"
            >
              Crear primer plan
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 ${
            forceMobileLayout ? '' : 'xl:grid-cols-2'
          } gap-4 sm:gap-5`}
        >
          {filteredPlans.map((plan) => {
            const isJoined = plan.attendees.some((a) => a.id === currentUserId);
            const isSaved = savedPlanIds.includes(plan.id);
            const isFull = plan.attendees.length >= plan.maxAttendees;
            const spotsLeft = Math.max(0, plan.maxAttendees - plan.attendees.length);

            return (
              <article
                key={plan.id}
                className="pixel-window p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Top clean unboxed metadata kicker */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-clean text-[#81d4fa] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-[#4fc3f7]">
                        {plan.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {plan.dateLabel}, {plan.time}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Dificultad {plan.difficulty}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(plan.id)}
                      aria-label={
                        isSaved ? 'Quitar de guardados' : 'Guardar plan'
                      }
                      aria-pressed={isSaved}
                      className={`min-h-[42px] min-w-[42px] flex items-center justify-center border-2 transition-colors shrink-0 ${
                        isSaved
                          ? 'bg-[#4fc3f7]/15 border-[#4fc3f7] text-[#4fc3f7]'
                          : 'bg-[#111a2e] border-[#2d4270] text-[#93b4d8] hover:text-[#e0f2fe] hover:border-[#4fc3f7]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Title + Viewpoint location */}
                  <div>
                    <h2 className="font-pixel text-base sm:text-lg text-[#e0f2fe] leading-snug">
                      {plan.viewpointName}
                    </h2>
                    <p className="font-clean text-xs sm:text-sm text-[#93b4d8] mt-1 tabular-nums">
                      {plan.zone} · a {plan.distanceKm.toFixed(1)} km · {plan.title}
                    </p>
                  </div>

                  {/* Clean legible description */}
                  <p className="font-clean text-sm sm:text-[15px] text-[#e0f2fe]/95 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* What to bring */}
                  <p className="font-clean text-xs sm:text-sm text-[#93b4d8]">
                    <span className="text-[#81d4fa] font-semibold">Qué llevar:</span>{' '}
                    {plan.toBring}
                  </p>
                </div>

                {/* Footer: Attendees & Actions */}
                <div
                  className={`pt-3 border-t-2 border-[#2d4270] flex flex-col ${
                    forceMobileLayout ? '' : 'sm:flex-row sm:items-center'
                  } justify-between gap-3`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex -space-x-2 shrink-0">
                      {plan.attendees.slice(0, 4).map((person) => (
                        <PixelAvatar
                          key={person.id}
                          avatarId={person.avatarId}
                          size={30}
                        />
                      ))}
                    </div>
                    <div className="text-xs font-clean text-[#93b4d8] tabular-nums truncate">
                      <span className="text-[#e0f2fe] font-semibold">
                        {plan.attendees.length}/{plan.maxAttendees} plazas
                      </span>{' '}
                      ·{' '}
                      {isFull
                        ? 'Grupo completo'
                        : `${spotsLeft} ${spotsLeft === 1 ? 'libre' : 'libres'}`}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenChat(plan.id)}
                      className="pixel-btn-secondary flex-1 sm:flex-none min-h-[44px] px-3.5 py-2 text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                      <span>Ver chat</span>
                    </button>

                    <button
                      type="button"
                      disabled={!isJoined && isFull}
                      onClick={() => onToggleJoin(plan.id)}
                      className={`pixel-btn flex-1 sm:flex-none min-h-[44px] px-4 py-2 text-xs font-bold whitespace-nowrap ${
                        isJoined
                          ? 'bg-[#111a2e] text-[#4fc3f7] border-[#4fc3f7]'
                          : isFull
                            ? 'bg-[#111a2e] text-[#93b4d8]'
                            : 'bg-[#4fc3f7] text-[#0a0e17]'
                      }`}
                    >
                      {isJoined
                        ? 'Apuntado · Salir'
                        : isFull
                          ? 'Plan lleno'
                          : 'Unirme al plan'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
