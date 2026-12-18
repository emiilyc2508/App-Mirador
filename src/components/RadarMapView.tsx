import React, { useMemo, useState } from 'react';
import { Check, MessageSquare } from 'lucide-react';
import { MeetupPlan, Viewpoint } from '../types';
import { PixelViewpointMiniScene } from './PixelArt';

interface RadarMapViewProps {
  viewpoints: Viewpoint[];
  plans: MeetupPlan[];
  visitedViewpointIds: string[];
  currentUserId: string;
  forceMobileLayout?: boolean;
  onToggleVisited: (viewpointId: string) => void;
  onToggleJoin: (planId: string) => void;
  onOpenChat: (planId: string) => void;
}

export const RadarMapView: React.FC<RadarMapViewProps> = ({
  viewpoints,
  plans,
  visitedViewpointIds,
  currentUserId,
  forceMobileLayout = false,
  onToggleVisited,
  onToggleJoin,
  onOpenChat,
}) => {
  const [selectedId, setSelectedId] = useState<string>(viewpoints[0]?.id ?? '');

  const selectedViewpoint = useMemo(
    () => viewpoints.find((v) => v.id === selectedId) ?? viewpoints[0],
    [viewpoints, selectedId]
  );

  const plansAtSelected = useMemo(
    () =>
      plans.filter(
        (p) =>
          p.viewpointId === selectedViewpoint?.id ||
          p.viewpointName === selectedViewpoint?.name
      ),
    [plans, selectedViewpoint]
  );

  const isVisited = selectedViewpoint
    ? visitedViewpointIds.includes(selectedViewpoint.id)
    : false;

  return (
    <div className="space-y-5">
      <header className="space-y-1.5">
        <h1 className="font-pixel text-xl sm:text-2xl text-[#e0f2fe]">
          Radar de Miradores
        </h1>
        <p className="font-clean text-sm sm:text-[15px] text-[#93b4d8]">
          Toca un punto brillante en el mapa o selecciona un mirador debajo para ver sus quedadas activas.
        </p>
      </header>

      <div
        className={`grid grid-cols-1 ${
          forceMobileLayout ? '' : 'lg:grid-cols-12'
        } gap-5 items-stretch`}
      >
        {/* Retro Radar Board */}
        <section
          className={`${
            forceMobileLayout ? '' : 'lg:col-span-7'
          } pixel-window-dark p-3.5 sm:p-4 flex flex-col gap-3`}
        >
          <div className="flex items-center justify-between text-xs font-pixel text-[#81d4fa]">
            <span>SECTOR LOCAL</span>
            <span className="tabular-nums text-[#4fc3f7]">
              {viewpoints.length} MIRADORES
            </span>
          </div>

          <div className="relative w-full aspect-[4/3] bg-[#0a0e17] border-2 border-[#2d4270] retro-grid-bg overflow-hidden">
            {/* Pixel topographic contours & coastline SVG */}
            <svg
              viewBox="0 0 100 75"
              shapeRendering="crispEdges"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="64,75 100,45 100,75" fill="#0d1b33" />
              <polyline
                points="64,75 72,67 78,65 86,57 94,52 100,45"
                fill="none"
                stroke="#2d4270"
                strokeWidth="0.6"
              />
              <rect x="8" y="8" width="44" height="22" fill="none" stroke="#1e3159" strokeWidth="0.5" />
              <rect x="14" y="12" width="28" height="14" fill="none" stroke="#243a69" strokeWidth="0.5" />
              <circle cx="50" cy="38" r="14" fill="none" stroke="#1f355c" strokeWidth="0.4" />
              <circle cx="50" cy="38" r="28" fill="none" stroke="#1f355c" strokeWidth="0.4" />
              <circle cx="50" cy="38" r="42" fill="none" stroke="#192a4a" strokeWidth="0.4" />
              <line x1="50" y1="0" x2="50" y2="75" stroke="#1b2c4d" strokeWidth="0.35" />
              <line x1="0" y1="38" x2="100" y2="38" stroke="#1b2c4d" strokeWidth="0.35" />
            </svg>

            {/* Subtle rotating radar sweep beam */}
            <div
              className="absolute left-1/2 top-1/2 w-[140%] h-[140%] -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-radar-sweep"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(79, 195, 247, 0.14) 0deg, rgba(79, 195, 247, 0) 42deg, transparent 360deg)',
              }}
              aria-hidden="true"
            />

            <div className="absolute inset-0 retro-scanlines" aria-hidden="true" />

            {/* User center position marker */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
              aria-hidden="true"
            >
              <span className="w-2.5 h-2.5 bg-[#e0f2fe] border border-[#0a0e17]" />
              <span className="font-pixel text-[9px] text-[#93b4d8] mt-1 bg-[#0a0e17]/80 px-1">
                TÚ
              </span>
            </div>

            {/* Interactive Viewpoint Beacons */}
            {viewpoints.map((vp, idx) => {
              const isSelected = vp.id === selectedViewpoint?.id;
              const activeCount = plans.filter(
                (p) => p.viewpointId === vp.id || p.viewpointName === vp.name
              ).length;

              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setSelectedId(vp.id)}
                  style={{ left: `${vp.mapX}%`, top: `${vp.mapY}%` }}
                  aria-label={`Seleccionar ${vp.name}`}
                  aria-pressed={isSelected}
                  className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex flex-col items-center justify-center group focus-visible:outline-2 focus-visible:outline-[#e0f2fe]"
                >
                  <span
                    className={`w-4 h-4 border-2 transition-transform ${
                      isSelected
                        ? 'bg-[#e0f2fe] border-[#4fc3f7] scale-125 shadow-[0_0_12px_#4fc3f7]'
                        : 'bg-[#4fc3f7] border-[#0a0e17] shadow-[0_0_8px_rgba(79,195,247,0.8)] group-hover:scale-110'
                    }`}
                  />
                  {/* Compact numbered badge on mobile so pins never collide; full name on sm+ desktop */}
                  <span
                    className={`mt-1 px-1.5 py-0.5 font-pixel text-[10px] whitespace-nowrap border tabular-nums ${
                      isSelected
                        ? 'bg-[#4fc3f7] text-[#0a0e17] border-[#0a0e17]'
                        : 'bg-[#0a0e17]/90 text-[#e0f2fe] border-[#2d4270]'
                    }`}
                  >
                    <span className={forceMobileLayout ? 'inline' : 'sm:hidden'}>
                      0{idx + 1}
                    </span>
                    <span className={forceMobileLayout ? 'hidden' : 'hidden sm:inline'}>
                      {vp.name}
                      {activeCount > 0 ? ` (${activeCount})` : ''}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick thumb-friendly selector strip */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {viewpoints.map((vp, idx) => {
              const isSelected = vp.id === selectedViewpoint?.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setSelectedId(vp.id)}
                  className={`min-h-[40px] px-3 py-1.5 font-pixel text-[11px] border-2 whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                    isSelected
                      ? 'bg-[#4fc3f7] text-[#0a0e17] border-[#0a0e17]'
                      : 'bg-[#0d1424] text-[#e0f2fe] border-[#2d4270] hover:border-[#4fc3f7]'
                  }`}
                >
                  0{idx + 1}. {vp.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Mini Detail Card for Selected Viewpoint */}
        {selectedViewpoint && (
          <aside
            className={`${
              forceMobileLayout ? '' : 'lg:col-span-5'
            } pixel-window p-4 sm:p-5 flex flex-col justify-between gap-5`}
          >
            <div className="space-y-4">
              <PixelViewpointMiniScene variant={selectedViewpoint.sceneVariant} />

              <div className="space-y-1.5">
                <div className="text-xs font-clean text-[#81d4fa] tabular-nums">
                  {selectedViewpoint.zone} · {selectedViewpoint.distanceKm.toFixed(1)} km · {selectedViewpoint.elevationM} m altitud
                </div>
                <h2 className="font-pixel text-lg text-[#e0f2fe]">
                  {selectedViewpoint.name}
                </h2>
              </div>

              <p className="font-clean text-sm text-[#e0f2fe]/95 leading-relaxed">
                {selectedViewpoint.description}
              </p>

              <p className="font-clean text-xs text-[#93b4d8]">
                <span className="text-[#81d4fa] font-semibold">Destaca por:</span>{' '}
                {selectedViewpoint.highlights}
              </p>

              <button
                type="button"
                onClick={() => onToggleVisited(selectedViewpoint.id)}
                className={`w-full min-h-[44px] px-4 py-2 text-xs flex items-center justify-center gap-2 border-2 transition-colors ${
                  isVisited
                    ? 'bg-[#4fc3f7]/15 border-[#4fc3f7] text-[#4fc3f7] font-pixel'
                    : 'pixel-btn-secondary'
                }`}
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  {isVisited ? 'Mirador visitado' : 'Marcar como visitado'}
                </span>
              </button>

              {/* Active Plans at this Viewpoint */}
              <div className="pt-3 border-t-2 border-[#2d4270] space-y-3">
                <h3 className="font-pixel text-xs text-[#81d4fa]">
                  Planes activos aquí ({plansAtSelected.length})
                </h3>

                {plansAtSelected.length === 0 ? (
                  <p className="font-clean text-sm text-[#93b4d8]">
                    Todavía no hay quedadas publicadas en este punto.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {plansAtSelected.map((plan) => {
                      const isJoined = plan.attendees.some(
                        (a) => a.id === currentUserId
                      );
                      const isFull = plan.attendees.length >= plan.maxAttendees;

                      return (
                        <div
                          key={plan.id}
                          className="p-3 bg-[#111a2e] border-2 border-[#2d4270] space-y-2.5"
                        >
                          <div>
                            <p className="font-clean text-xs text-[#81d4fa] tabular-nums">
                              {plan.category} · {plan.dateLabel}, {plan.time} ·{' '}
                              {plan.attendees.length}/{plan.maxAttendees} plazas
                            </p>
                            <p className="font-clean text-sm font-semibold text-[#e0f2fe] mt-0.5">
                              {plan.title}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenChat(plan.id)}
                              className="pixel-btn-secondary flex-1 sm:flex-none min-h-[42px] px-3 py-1.5 text-[11px] flex items-center justify-center gap-1.5 whitespace-nowrap"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>Ver chat</span>
                            </button>
                            <button
                              type="button"
                              disabled={!isJoined && isFull}
                              onClick={() => onToggleJoin(plan.id)}
                              className={`pixel-btn flex-1 sm:flex-none min-h-[42px] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap ${
                                isJoined
                                  ? 'bg-[#1a2642] text-[#4fc3f7] border-[#4fc3f7]'
                                  : 'bg-[#4fc3f7] text-[#0a0e17]'
                              }`}
                            >
                              {isJoined
                                ? 'Apuntado'
                                : isFull
                                  ? 'Lleno'
                                  : 'Unirme'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
