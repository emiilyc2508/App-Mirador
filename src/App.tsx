import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { ChatView } from './components/ChatView';
import { CreatePlanView } from './components/CreatePlanView';
import { ExploreView } from './components/ExploreView';
import { MobileBottomNav, Navigation } from './components/Navigation';
import { ProfileView } from './components/ProfileView';
import { RadarMapView } from './components/RadarMapView';
import {
  BADGE_DEFINITIONS,
  INITIAL_MESSAGES,
  INITIAL_PLANS,
  INITIAL_VIEWPOINTS,
  SIMULATED_REPLIES,
} from './data/mockData';
import {
  ChatMessage,
  DifficultyLevel,
  MeetupPlan,
  NavSection,
  PlanCategory,
  UserProfile,
  Viewpoint,
} from './types';

const STORAGE_KEYS = {
  USER: 'miradoria_v1_user',
  ONBOARDED: 'miradoria_v1_onboarded',
  VIEWPOINTS: 'miradoria_v1_viewpoints',
  PLANS: 'miradoria_v1_plans',
  MESSAGES: 'miradoria_v1_messages',
  SAVED: 'miradoria_v1_saved',
  VISITED: 'miradoria_v1_visited',
  SENT_MSG: 'miradoria_v1_sent_msg',
};

const DEFAULT_GUEST_USER: UserProfile = {
  id: 'guest',
  username: 'Invitado',
  avatarId: 'scout',
  neighborhood: 'Tu barrio',
  bio: 'Explorando miradores cercanos al caer la tarde.',
  isGuest: true,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(
    now.getMinutes()
  ).padStart(2, '0')}`;
}

function formatDateLabel(dateStr: string): string {
  if (dateStr === '2026-12-18') return 'Hoy';
  if (dateStr === '2026-12-19') return 'Mañana';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
    });
  } catch {
    return dateStr;
  }
}

export default function App() {
  const [user, setUser] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.USER, DEFAULT_GUEST_USER)
  );
  const [viewpoints, setViewpoints] = useState<Viewpoint[]>(() =>
    readStorage<Viewpoint[]>(STORAGE_KEYS.VIEWPOINTS, INITIAL_VIEWPOINTS)
  );
  const [plans, setPlans] = useState<MeetupPlan[]>(() =>
    readStorage<MeetupPlan[]>(STORAGE_KEYS.PLANS, INITIAL_PLANS)
  );
  const [messagesByPlan, setMessagesByPlan] = useState<
    Record<string, ChatMessage[]>
  >(() =>
    readStorage<Record<string, ChatMessage[]>>(
      STORAGE_KEYS.MESSAGES,
      INITIAL_MESSAGES
    )
  );
  const [savedPlanIds, setSavedPlanIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.SAVED, ['plan-3'])
  );
  const [visitedViewpointIds, setVisitedViewpointIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.VISITED, ['vp-carmel'])
  );
  const [hasSentMessage, setHasSentMessage] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.SENT_MSG, false)
  );

  const [activeSection, setActiveSection] = useState<NavSection>('explore');
  const [selectedChatPlanId, setSelectedChatPlanId] = useState<string | null>(
    null
  );

  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(STORAGE_KEYS.ONBOARDED);
    } catch {
      return false;
    }
  });
  const [isFirstTimePrompt, setIsFirstTimePrompt] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(STORAGE_KEYS.ONBOARDED);
    } catch {
      return false;
    }
  });

  const [pendingJoinPlanId, setPendingJoinPlanId] = useState<string | null>(
    null
  );
  const [pendingGoCreate, setPendingGoCreate] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mobilePreviewMode, setMobilePreviewMode] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIEWPOINTS, JSON.stringify(viewpoints));
    } catch {
      // Ignore storage quota errors
    }
  }, [viewpoints]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(plans));
    } catch {
      // Ignore storage quota errors
    }
  }, [plans]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.MESSAGES,
        JSON.stringify(messagesByPlan)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [messagesByPlan]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedPlanIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPlanIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.VISITED,
        JSON.stringify(visitedViewpointIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [visitedViewpointIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SENT_MSG,
        JSON.stringify(hasSentMessage)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [hasSentMessage]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const joinedPlans = useMemo(
    () => plans.filter((p) => p.attendees.some((a) => a.id === user.id)),
    [plans, user.id]
  );

  const unlockedBadgeIds = useMemo(() => {
    const unlocked: string[] = [];
    if (joinedPlans.some((p) => p.category === 'Atardecer')) {
      unlocked.push('badge-sunset');
    }
    if (joinedPlans.some((p) => p.category === 'Nocturno')) {
      unlocked.push('badge-night');
    }
    if (plans.some((p) => p.creatorId === user.id)) {
      unlocked.push('badge-host');
    }
    if (visitedViewpointIds.length >= 3) {
      unlocked.push('badge-cartographer');
    }
    if (hasSentMessage) {
      unlocked.push('badge-coffee');
    }
    if (joinedPlans.length >= 3) {
      unlocked.push('badge-constellation');
    }
    return unlocked;
  }, [joinedPlans, plans, user.id, visitedViewpointIds.length, hasSentMessage]);

  const scheduleSimulatedReply = (
    plan: MeetupPlan,
    customText?: string,
    delayMs = 1100
  ) => {
    const otherAttendee = plan.attendees.find((a) => a.id !== user.id);
    if (!otherAttendee) return;

    const timerId = window.setTimeout(() => {
      const replyText =
        customText ??
        SIMULATED_REPLIES[Math.floor(Math.random() * SIMULATED_REPLIES.length)];
      const replyMsg: ChatMessage = {
        id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        planId: plan.id,
        senderId: otherAttendee.id,
        senderName: otherAttendee.username,
        senderAvatar: otherAttendee.avatarId,
        text: replyText,
        timestamp: formatCurrentTime(),
      };
      setMessagesByPlan((prev) => ({
        ...prev,
        [plan.id]: [...(prev[plan.id] ?? []), replyMsg],
      }));
    }, delayMs);

    timersRef.current.push(timerId);
  };

  const executeJoinToggle = (planId: string, activeUser: UserProfile) => {
    const targetPlan = plans.find((p) => p.id === planId);
    if (!targetPlan) return;

    const alreadyJoined = targetPlan.attendees.some(
      (a) => a.id === activeUser.id
    );

    if (alreadyJoined) {
      setPlans((prev) =>
        prev.map((p) =>
          p.id === planId
            ? {
                ...p,
                attendees: p.attendees.filter((a) => a.id !== activeUser.id),
              }
            : p
        )
      );
      showToast(`Has salido del plan en ${targetPlan.viewpointName}.`);
      return;
    }

    if (targetPlan.attendees.length >= targetPlan.maxAttendees) {
      showToast('Este plan ya está completo.');
      return;
    }

    const updatedPlan: MeetupPlan = {
      ...targetPlan,
      attendees: [
        ...targetPlan.attendees,
        {
          id: activeUser.id,
          username: activeUser.username,
          avatarId: activeUser.avatarId,
          neighborhood: activeUser.neighborhood,
          role: 'Explorador',
        },
      ],
    };

    setPlans((prev) =>
      prev.map((p) => (p.id === planId ? updatedPlan : p))
    );

    const sysMsg: ChatMessage = {
      id: `sys-${Date.now()}`,
      planId,
      senderId: 'system',
      senderName: 'Sistema',
      senderAvatar: 'scout',
      text: `${activeUser.username} se ha unido al plan`,
      timestamp: formatCurrentTime(),
      isSystem: true,
    };

    setMessagesByPlan((prev) => ({
      ...prev,
      [planId]: [...(prev[planId] ?? []), sysMsg],
    }));

    showToast(`Te has unido a ${targetPlan.viewpointName}.`);
    scheduleSimulatedReply(
      updatedPlan,
      `¡Hola ${activeUser.username}! Qué alegría que te sumes a ${targetPlan.viewpointName}.`,
      1000
    );
  };

  const handleToggleJoin = (planId: string) => {
    if (user.isGuest) {
      setPendingJoinPlanId(planId);
      setIsFirstTimePrompt(false);
      setIsAuthOpen(true);
      showToast('Crea tu ficha de explorador para unirte a un plan.');
      return;
    }
    executeJoinToggle(planId, user);
  };

  const handleToggleSave = (planId: string) => {
    setSavedPlanIds((prev) => {
      const exists = prev.includes(planId);
      showToast(exists ? 'Plan quitado de guardados.' : 'Plan guardado en tu perfil.');
      return exists ? prev.filter((id) => id !== planId) : [...prev, planId];
    });
  };

  const handleToggleVisited = (viewpointId: string) => {
    setVisitedViewpointIds((prev) => {
      const exists = prev.includes(viewpointId);
      showToast(
        exists
          ? 'Mirador quitado de visitados.'
          : 'Mirador añadido a tu historial.'
      );
      return exists
        ? prev.filter((id) => id !== viewpointId)
        : [...prev, viewpointId];
    });
  };

  const handleOpenChat = (planId: string) => {
    setSelectedChatPlanId(planId);
    setActiveSection('chat');
  };

  const handleNavigate = (section: NavSection) => {
    if (section === 'create' && user.isGuest) {
      setPendingGoCreate(true);
      setIsFirstTimePrompt(false);
      setIsAuthOpen(true);
      showToast('Registra tu perfil en un momento para publicar una quedada.');
      return;
    }
    setActiveSection(section);
  };

  const handleSaveProfile = (newProfile: UserProfile) => {
    const previousId = user.id;
    setUser(newProfile);
    setIsAuthOpen(false);
    setIsFirstTimePrompt(false);
    try {
      localStorage.setItem(STORAGE_KEYS.ONBOARDED, '1');
    } catch {
      // Ignore storage error
    }

    // Update user details across already-joined plans and sent messages
    setPlans((prev) =>
      prev.map((plan) => ({
        ...plan,
        creatorName:
          plan.creatorId === previousId ? newProfile.username : plan.creatorName,
        attendees: plan.attendees.map((a) =>
          a.id === previousId
            ? {
                ...a,
                id: newProfile.id,
                username: newProfile.username,
                avatarId: newProfile.avatarId,
                neighborhood: newProfile.neighborhood,
              }
            : a
        ),
      }))
    );

    if (pendingJoinPlanId) {
      const planToJoin = pendingJoinPlanId;
      setPendingJoinPlanId(null);
      executeJoinToggle(planToJoin, newProfile);
    } else if (pendingGoCreate) {
      setPendingGoCreate(false);
      setActiveSection('create');
    } else {
      showToast(`Ficha guardada. ¡Hola, ${newProfile.username}!`);
    }
  };

  const handleCloseAuth = () => {
    setIsAuthOpen(false);
    setPendingJoinPlanId(null);
    setPendingGoCreate(false);
    try {
      localStorage.setItem(STORAGE_KEYS.ONBOARDED, '1');
    } catch {
      // Ignore storage error
    }
  };

  const handleCreatePlan = (payload: {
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
  }) => {
    let resolvedViewpoint = viewpoints.find((v) => v.id === payload.viewpointId);

    if (!resolvedViewpoint && payload.customViewpointName) {
      const newVp: Viewpoint = {
        id: `vp-custom-${Date.now()}`,
        name: payload.customViewpointName,
        zone: payload.customZone || 'Tu zona',
        distanceKm: 1.9,
        elevationM: 210,
        difficulty: payload.difficulty,
        description: payload.description,
        bestMoment: payload.category,
        highlights: 'Añadido por la comunidad · Vistas nocturnas',
        mapX: 64,
        mapY: 44,
        sceneVariant: 'city',
      };
      setViewpoints((prev) => [...prev, newVp]);
      resolvedViewpoint = newVp;
    }

    if (!resolvedViewpoint) return;

    const newPlanId = `plan-${Date.now()}`;
    const newPlan: MeetupPlan = {
      id: newPlanId,
      viewpointId: resolvedViewpoint.id,
      viewpointName: resolvedViewpoint.name,
      zone: resolvedViewpoint.zone,
      distanceKm: resolvedViewpoint.distanceKm,
      title: payload.title,
      date: payload.date,
      dateLabel: formatDateLabel(payload.date),
      time: payload.time,
      category: payload.category,
      difficulty: payload.difficulty,
      maxAttendees: payload.maxAttendees,
      attendees: [
        {
          id: user.id,
          username: user.username,
          avatarId: user.avatarId,
          neighborhood: user.neighborhood,
          role: 'Anfitrión',
        },
      ],
      description: payload.description,
      toBring: payload.toBring,
      creatorId: user.id,
      creatorName: user.username,
      isToday: payload.date === '2026-12-18',
    };

    const welcomeMsg: ChatMessage = {
      id: `m-init-${Date.now()}`,
      planId: newPlanId,
      senderId: user.id,
      senderName: user.username,
      senderAvatar: user.avatarId,
      text: `¡Sala abierta para ${resolvedViewpoint.name}! Qué llevar: ${payload.toBring}.`,
      timestamp: formatCurrentTime(),
    };

    setPlans((prev) => [newPlan, ...prev]);
    setMessagesByPlan((prev) => ({
      ...prev,
      [newPlanId]: [welcomeMsg],
    }));

    setActiveSection('explore');
    showToast(`Quedada publicada en ${resolvedViewpoint.name}.`);
  };

  const handleSendMessage = (planId: string, text: string) => {
    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      planId,
      senderId: user.id,
      senderName: user.username,
      senderAvatar: user.avatarId,
      text,
      timestamp: formatCurrentTime(),
    };

    setMessagesByPlan((prev) => ({
      ...prev,
      [planId]: [...(prev[planId] ?? []), newMsg],
    }));
    setHasSentMessage(true);

    const targetPlan = plans.find((p) => p.id === planId);
    if (targetPlan) {
      scheduleSimulatedReply(targetPlan, undefined, 1200);
    }
  };

  return (
    <div
      className={
        mobilePreviewMode
          ? 'min-h-screen bg-[#05080f] text-[#e0f2fe] md:py-6 md:px-4 flex flex-col items-center justify-center'
          : 'min-h-screen bg-[#0a0e17] text-[#e0f2fe]'
      }
    >
      <div
        className={
          mobilePreviewMode
            ? 'w-full max-w-[398px] md:h-[820px] md:max-h-[92vh] bg-[#0a0e17] md:border-4 md:border-[#2d4270] md:shadow-[0_12px_0_0_#03050a] flex flex-col overflow-hidden relative'
            : 'w-full'
        }
      >
        <Navigation
          activeSection={activeSection}
          onNavigate={handleNavigate}
          user={user}
          joinedPlansCount={joinedPlans.length}
          forceMobileLayout={mobilePreviewMode}
          onToggleMobilePreview={() => setMobilePreviewMode((prev) => !prev)}
          onOpenAuth={() => {
            setIsFirstTimePrompt(false);
            setIsAuthOpen(true);
          }}
        />

        <main
          className={
            mobilePreviewMode
              ? 'flex-1 overflow-y-auto pb-4'
              : 'md:pl-64 pb-24 md:pb-10'
          }
        >
          <div
            className={
              mobilePreviewMode
                ? 'px-3.5 py-4'
                : 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6'
            }
          >
            {activeSection === 'explore' && (
              <ExploreView
                plans={plans}
                currentUserId={user.id}
                savedPlanIds={savedPlanIds}
                forceMobileLayout={mobilePreviewMode}
                onToggleJoin={handleToggleJoin}
                onToggleSave={handleToggleSave}
                onOpenChat={handleOpenChat}
                onGoToCreate={() => handleNavigate('create')}
              />
            )}

            {activeSection === 'create' && (
              <CreatePlanView
                viewpoints={viewpoints}
                onCreatePlan={handleCreatePlan}
                onCancel={() => setActiveSection('explore')}
              />
            )}

            {activeSection === 'chat' && (
              <ChatView
                plans={plans}
                messagesByPlan={messagesByPlan}
                selectedPlanId={selectedChatPlanId}
                currentUserId={user.id}
                forceMobileLayout={mobilePreviewMode}
                onSelectPlan={(planId) => setSelectedChatPlanId(planId)}
                onSendMessage={handleSendMessage}
                onToggleJoin={handleToggleJoin}
                onGoToExplore={() => setActiveSection('explore')}
              />
            )}

            {activeSection === 'radar' && (
              <RadarMapView
                viewpoints={viewpoints}
                plans={plans}
                visitedViewpointIds={visitedViewpointIds}
                currentUserId={user.id}
                forceMobileLayout={mobilePreviewMode}
                onToggleVisited={handleToggleVisited}
                onToggleJoin={handleToggleJoin}
                onOpenChat={handleOpenChat}
              />
            )}

            {activeSection === 'profile' && (
              <ProfileView
                user={user}
                plans={plans}
                viewpoints={viewpoints}
                savedPlanIds={savedPlanIds}
                visitedViewpointIds={visitedViewpointIds}
                unlockedBadgeIds={unlockedBadgeIds}
                badgeDefinitions={BADGE_DEFINITIONS}
                forceMobileLayout={mobilePreviewMode}
                onEditProfile={() => {
                  setIsFirstTimePrompt(false);
                  setIsAuthOpen(true);
                }}
                onToggleVisited={handleToggleVisited}
                onOpenChat={handleOpenChat}
                onToggleJoin={handleToggleJoin}
              />
            )}
          </div>
        </main>

        {mobilePreviewMode && (
          <MobileBottomNav
            activeSection={activeSection}
            onNavigate={handleNavigate}
            joinedPlansCount={joinedPlans.length}
            isPreviewFrame
          />
        )}

        {/* Cozy Pixel Toast Notification */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`${
              mobilePreviewMode
                ? 'absolute bottom-18 right-3 left-3'
                : 'fixed bottom-20 md:bottom-6 right-4 max-w-xs'
            } z-50 px-4 py-3 bg-[#111a2e] border-2 border-[#4fc3f7] shadow-[0_4px_0_0_#05080f] font-clean text-xs sm:text-sm text-[#e0f2fe]`}
          >
            {toast}
          </div>
        )}
      </div>

      <AuthModal
        key={isAuthOpen ? 'open' : 'closed'}
        isOpen={isAuthOpen}
        initialUser={user}
        isFirstTimePrompt={isFirstTimePrompt}
        onSaveProfile={handleSaveProfile}
        onClose={handleCloseAuth}
      />
    </div>
  );
}
