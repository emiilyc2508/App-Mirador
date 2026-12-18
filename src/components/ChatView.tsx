import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Send, Users } from 'lucide-react';
import { ChatMessage, MeetupPlan } from '../types';
import { PixelAvatar } from './PixelArt';

interface ChatViewProps {
  plans: MeetupPlan[];
  messagesByPlan: Record<string, ChatMessage[]>;
  selectedPlanId: string | null;
  currentUserId: string;
  forceMobileLayout?: boolean;
  onSelectPlan: (planId: string) => void;
  onSendMessage: (planId: string, text: string) => void;
  onToggleJoin: (planId: string) => void;
  onGoToExplore: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  plans,
  messagesByPlan,
  selectedPlanId,
  currentUserId,
  forceMobileLayout = false,
  onSelectPlan,
  onSendMessage,
  onToggleJoin,
  onGoToExplore,
}) => {
  const [draft, setDraft] = useState('');
  const [showAttendees, setShowAttendees] = useState(false);
  const [mobileInRoom, setMobileInRoom] = useState<boolean>(
    Boolean(selectedPlanId)
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedPlanId) {
      setMobileInRoom(true);
    }
  }, [selectedPlanId]);

  const joinedPlans = useMemo(
    () =>
      plans.filter((plan) =>
        plan.attendees.some((a) => a.id === currentUserId)
      ),
    [plans, currentUserId]
  );

  const activePlan = useMemo(() => {
    if (selectedPlanId) {
      const found = plans.find((p) => p.id === selectedPlanId);
      if (found) return found;
    }
    return joinedPlans[0] ?? null;
  }, [plans, joinedPlans, selectedPlanId]);

  const sidebarPlans = useMemo(() => {
    if (activePlan && !joinedPlans.some((p) => p.id === activePlan.id)) {
      return [activePlan, ...joinedPlans];
    }
    return joinedPlans;
  }, [joinedPlans, activePlan]);

  const activeMessages = activePlan ? messagesByPlan[activePlan.id] ?? [] : [];
  const isJoinedActive = activePlan
    ? activePlan.attendees.some((a) => a.id === currentUserId)
    : false;
  const isFullActive = activePlan
    ? activePlan.attendees.length >= activePlan.maxAttendees
    : false;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, activePlan?.id, mobileInRoom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlan || !draft.trim() || !isJoinedActive) return;
    onSendMessage(activePlan.id, draft.trim());
    setDraft('');
  };

  if (sidebarPlans.length === 0) {
    return (
      <div className="pixel-window p-6 sm:p-8 text-center space-y-4 max-w-xl mx-auto mt-4 sm:mt-6">
        <h1 className="font-pixel text-lg sm:text-xl text-[#e0f2fe]">
          Tus salas de chat
        </h1>
        <p className="font-clean text-sm sm:text-[15px] text-[#93b4d8] leading-relaxed">
          Todavía no te has apuntado a ningún plan. Únete a una quedada en Explorar o crea la tuya para empezar a conversar con el grupo.
        </p>
        <button
          type="button"
          onClick={onGoToExplore}
          className="pixel-btn min-h-[44px] px-5 py-2.5 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold whitespace-nowrap"
        >
          Explorar miradores
        </button>
      </div>
    );
  }

  const showSidebarOnMobile = !mobileInRoom;
  const showRoomOnMobile = mobileInRoom;

  return (
    <div className="space-y-4">
      <header
        className={`${
          mobileInRoom
            ? forceMobileLayout
              ? 'hidden'
              : 'hidden lg:flex'
            : 'flex'
        } items-center justify-between gap-4`}
      >
        <div>
          <h1 className="font-pixel text-xl sm:text-2xl text-[#e0f2fe]">
            Salas de Chat
          </h1>
          <p className="font-clean text-sm text-[#93b4d8]">
            Coordina el punto de encuentro y qué llevar en cada mirador.
          </p>
        </div>
      </header>

      <div
        className={`grid grid-cols-1 ${
          forceMobileLayout ? '' : 'lg:grid-cols-12'
        } gap-4 ${
          forceMobileLayout
            ? 'h-[calc(100%-0.5rem)]'
            : 'min-h-[480px] lg:h-[calc(100vh-11rem)]'
        }`}
      >
        {/* Plans List Sidebar */}
        <aside
          className={`${
            showSidebarOnMobile
              ? 'flex'
              : forceMobileLayout
                ? 'hidden'
                : 'hidden lg:flex'
          } ${
            forceMobileLayout ? '' : 'lg:col-span-4'
          } pixel-window-dark p-3 flex-col gap-2 overflow-y-auto`}
        >
          <p className="font-pixel text-[11px] text-[#81d4fa] px-1 pb-1">
            TUS QUEDADAS ({joinedPlans.length})
          </p>
          <div className="space-y-2">
            {sidebarPlans.map((plan) => {
              const isSelected = plan.id === activePlan?.id;
              const msgs = messagesByPlan[plan.id] ?? [];
              const lastMsg = msgs[msgs.length - 1];
              const member = plan.attendees.some((a) => a.id === currentUserId);

              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    onSelectPlan(plan.id);
                    setMobileInRoom(true);
                    setShowAttendees(false);
                  }}
                  className={`w-full min-h-[60px] text-left p-3 border-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#4fc3f7] ${
                    isSelected
                      ? 'bg-[#1a2642] border-[#4fc3f7]'
                      : 'bg-[#0d1424] border-[#2d4270] hover:border-[#4fc3f7]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-xs text-[#e0f2fe] truncate">
                      {plan.viewpointName}
                    </span>
                    <span className="font-clean text-[11px] text-[#81d4fa] tabular-nums shrink-0">
                      {plan.time}
                    </span>
                  </div>
                  <p className="font-clean text-xs text-[#93b4d8] truncate mt-0.5">
                    {!member ? 'Vista previa · Sin unirte aún' : plan.title}
                  </p>
                  {lastMsg && (
                    <p className="font-clean text-xs text-[#e0f2fe]/75 truncate mt-1.5">
                      <span className="text-[#81d4fa]">{lastMsg.senderName}:</span>{' '}
                      {lastMsg.text}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Chat Room */}
        {activePlan && (
          <section
            className={`${
              showRoomOnMobile
                ? 'flex'
                : forceMobileLayout
                  ? 'hidden'
                  : 'hidden lg:flex'
            } ${
              forceMobileLayout ? 'h-[610px]' : 'lg:col-span-8 h-[calc(100dvh-10.5rem)] lg:h-auto min-h-[430px]'
            } pixel-window flex-col overflow-hidden`}
          >
            {/* Room Header */}
            <div className="p-3 sm:p-4 bg-[#111a2e] border-b-2 border-[#2d4270] flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileInRoom(false)}
                  aria-label="Volver a salas de chat"
                  className={`${
                    forceMobileLayout ? 'flex' : 'flex lg:hidden'
                  } min-h-[40px] min-w-[40px] items-center justify-center bg-[#1a2642] border-2 border-[#2d4270] text-[#81d4fa] hover:border-[#4fc3f7] shrink-0`}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="min-w-0">
                  <h2 className="font-pixel text-xs sm:text-base text-[#e0f2fe] truncate">
                    {activePlan.viewpointName}
                  </h2>
                  <p className="font-clean text-xs text-[#93b4d8] truncate tabular-nums">
                    {activePlan.dateLabel}, {activePlan.time} · {activePlan.title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAttendees((prev) => !prev)}
                aria-expanded={showAttendees}
                className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 text-xs flex items-center gap-1.5 border-2 transition-colors whitespace-nowrap shrink-0 ${
                  showAttendees
                    ? 'bg-[#4fc3f7] text-[#0a0e17] border-[#0b2239] font-pixel font-bold'
                    : 'pixel-btn-secondary'
                }`}
              >
                <Users className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">
                  {activePlan.attendees.length}/{activePlan.maxAttendees}
                </span>
              </button>
            </div>

            {/* Body: Messages + Optional Attendees Panel */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 bg-[#0d1424]">
                  {activeMessages.length === 0 ? (
                    <p className="font-clean text-sm text-[#93b4d8] text-center py-8">
                      Aún no hay mensajes en esta sala. ¡Saluda al grupo!
                    </p>
                  ) : (
                    activeMessages.map((msg) => {
                      const isOwn = msg.senderId === currentUserId;

                      if (msg.isSystem) {
                        return (
                          <div key={msg.id} className="text-center py-1">
                            <span className="inline-block px-3 py-1 bg-[#111a2e] border border-[#2d4270] font-clean text-xs text-[#81d4fa]">
                              {msg.text}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={msg.id}
                          className={`flex items-start gap-2.5 sm:gap-3 ${
                            isOwn ? 'flex-row-reverse' : ''
                          }`}
                        >
                          <PixelAvatar
                            avatarId={msg.senderAvatar}
                            size={32}
                            className="mt-0.5"
                          />
                          <div
                            className={`max-w-[82%] sm:max-w-[74%] px-3 py-2 sm:px-3.5 sm:py-2.5 border-2 ${
                              isOwn
                                ? 'bg-[#1b365d] border-[#4fc3f7] text-[#e0f2fe]'
                                : 'bg-[#1a2642] border-[#2d4270] text-[#e0f2fe]'
                            }`}
                          >
                            <div
                              className={`flex items-baseline gap-2 mb-1 ${
                                isOwn ? 'justify-end' : ''
                              }`}
                            >
                              <span className="font-clean text-xs font-semibold text-[#81d4fa]">
                                {isOwn ? 'Tú' : msg.senderName}
                              </span>
                              <span className="font-clean text-[11px] text-[#93b4d8] tabular-nums">
                                {msg.timestamp}
                              </span>
                            </div>
                            <p className="font-clean text-sm sm:text-[15px] leading-relaxed text-[#e0f2fe] break-words">
                              {msg.text}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Composer or Join Prompt */}
                {isJoinedActive ? (
                  <form
                    onSubmit={handleSubmit}
                    className="p-2.5 sm:p-3 bg-[#111a2e] border-t-2 border-[#2d4270] flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Escribe un mensaje..."
                      aria-label="Escribe un mensaje al grupo"
                      className="pixel-input flex-1 min-h-[44px] px-3 py-2 text-base md:text-sm font-clean placeholder:text-[#7a97bd]"
                    />
                    <button
                      type="submit"
                      disabled={!draft.trim()}
                      aria-label="Enviar mensaje"
                      className="pixel-btn min-h-[44px] px-3.5 sm:px-4 py-2 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span className={forceMobileLayout ? 'hidden' : 'hidden sm:inline'}>
                        Enviar
                      </span>
                    </button>
                  </form>
                ) : (
                  <div className="p-3 bg-[#111a2e] border-t-2 border-[#2d4270] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <p className="font-clean text-xs sm:text-sm text-[#93b4d8]">
                      Únete a este plan para poder enviar mensajes al grupo.
                    </p>
                    <button
                      type="button"
                      disabled={isFullActive}
                      onClick={() => onToggleJoin(activePlan.id)}
                      className="pixel-btn min-h-[44px] px-4 py-2 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold whitespace-nowrap shrink-0"
                    >
                      {isFullActive ? 'Plan lleno' : 'Unirme al plan'}
                    </button>
                  </div>
                )}
              </div>

              {/* Attendees Drawer Panel */}
              {showAttendees && (
                <aside
                  className={`w-full ${
                    forceMobileLayout
                      ? 'border-t-2 max-h-52'
                      : 'md:w-64 border-t-2 md:border-t-0 md:border-l-2 max-h-52 md:max-h-none'
                  } bg-[#111a2e] border-[#2d4270] p-3.5 overflow-y-auto`}
                >
                  <h3 className="font-pixel text-xs text-[#81d4fa] mb-3">
                    Asistentes ({activePlan.attendees.length})
                  </h3>
                  <ul className="space-y-2">
                    {activePlan.attendees.map((person) => (
                      <li
                        key={person.id}
                        className="flex items-center gap-2.5 p-2 bg-[#1a2642] border border-[#2d4270]"
                      >
                        <PixelAvatar avatarId={person.avatarId} size={32} />
                        <div className="min-w-0">
                          <p className="font-clean text-xs font-semibold text-[#e0f2fe] truncate">
                            {person.id === currentUserId
                              ? `${person.username} (Tú)`
                              : person.username}
                          </p>
                          <p className="font-clean text-[11px] text-[#93b4d8] truncate">
                            {person.neighborhood}
                            {person.role ? ` · ${person.role}` : ''}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
