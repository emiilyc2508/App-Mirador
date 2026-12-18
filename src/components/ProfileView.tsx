import React, { useMemo, useState } from 'react';
import { Check, Edit3, MessageSquare } from 'lucide-react';
import {
  BadgeDefinition,
  MeetupPlan,
  UserProfile,
  Viewpoint,
} from '../types';
import { PixelAvatar, PixelBadgeIcon } from './PixelArt';

interface ProfileViewProps {
  user: UserProfile;
  plans: MeetupPlan[];
  viewpoints: Viewpoint[];
  savedPlanIds: string[];
  visitedViewpointIds: string[];
  unlockedBadgeIds: string[];
  badgeDefinitions: BadgeDefinition[];
  forceMobileLayout?: boolean;
  onEditProfile: () => void;
  onToggleVisited: (viewpointId: string) => void;
  onOpenChat: (planId: string) => void;
  onToggleJoin: (planId: string) => void;
}

type ProfileTab = 'joined' | 'created' | 'saved';

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  plans,
  viewpoints,
  savedPlanIds,
  visitedViewpointIds,
  unlockedBadgeIds,
  badgeDefinitions,
  forceMobileLayout = false,
  onEditProfile,
  onToggleVisited,
  onOpenChat,
  onToggleJoin,
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('joined');

  const joinedPlans = useMemo(
    () => plans.filter((p) => p.attendees.some((a) => a.id === user.id)),
    [plans, user.id]
  );

  const createdPlans = useMemo(
    () => plans.filter((p) => p.creatorId === user.id),
    [plans, user.id]
  );

  const savedPlans = useMemo(
    () => plans.filter((p) => savedPlanIds.includes(p.id)),
    [plans, savedPlanIds]
  );

  const displayedPlans =
    activeTab === 'joined'
      ? joinedPlans
      : activeTab === 'created'
        ? createdPlans
        : savedPlans;

  return (
    <div className="space-y-5">
      {/* User Header Card */}
      <section
        className={`pixel-window p-4 sm:p-6 flex flex-col ${
          forceMobileLayout ? '' : 'sm:flex-row sm:items-center'
        } justify-between gap-4`}
      >
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
          <PixelAvatar avatarId={user.avatarId} size={64} />
          <div className="space-y-1 min-w-0">
            <h1 className="font-pixel text-lg sm:text-2xl text-[#e0f2fe] truncate">
              {user.username}
            </h1>
            <p className="font-clean text-xs sm:text-sm text-[#81d4fa]">
              Zona: {user.neighborhood}
              {user.isGuest ? ' · Perfil de invitado' : ''}
            </p>
            <p className="font-clean text-sm text-[#e0f2fe]/90 max-w-xl leading-relaxed pt-1">
              {user.bio}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          className="pixel-btn-secondary min-h-[44px] px-4 py-2 text-xs flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <Edit3 className="w-4 h-4 shrink-0" />
          <span>{user.isGuest ? 'Registrar perfil' : 'Editar perfil'}</span>
        </button>
      </section>

      {/* 3 Compact Stat Blocks */}
      <section className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="pixel-window-dark p-3 sm:p-4">
          <p className="font-pixel text-lg sm:text-2xl text-[#4fc3f7] tabular-nums">
            {joinedPlans.length}
          </p>
          <p className="font-clean text-[11px] sm:text-sm text-[#93b4d8] mt-1">
            Planes activos
          </p>
        </div>
        <div className="pixel-window-dark p-3 sm:p-4">
          <p className="font-pixel text-lg sm:text-2xl text-[#4fc3f7] tabular-nums">
            {visitedViewpointIds.length}
          </p>
          <p className="font-clean text-[11px] sm:text-sm text-[#93b4d8] mt-1">
            Visitados
          </p>
        </div>
        <div className="pixel-window-dark p-3 sm:p-4">
          <p className="font-pixel text-lg sm:text-2xl text-[#4fc3f7] tabular-nums">
            {unlockedBadgeIds.length}/{badgeDefinitions.length}
          </p>
          <p className="font-clean text-[11px] sm:text-sm text-[#93b4d8] mt-1">
            Insignias
          </p>
        </div>
      </section>

      {/* Badges & Visited Viewpoints */}
      <div
        className={`grid grid-cols-1 ${
          forceMobileLayout ? '' : 'lg:grid-cols-12'
        } gap-5`}
      >
        {/* Badges */}
        <section
          className={`${
            forceMobileLayout ? '' : 'lg:col-span-7'
          } pixel-window p-4 sm:p-5 space-y-4`}
        >
          <h2 className="font-pixel text-base text-[#e0f2fe]">
            Insignias de explorador
          </h2>
          <div
            className={`grid grid-cols-1 ${
              forceMobileLayout ? '' : 'sm:grid-cols-2'
            } gap-3`}
          >
            {badgeDefinitions.map((badge) => {
              const unlocked = unlockedBadgeIds.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-3 border-2 flex items-start gap-3 ${
                    unlocked
                      ? 'bg-[#111a2e] border-[#4fc3f7]'
                      : 'bg-[#0d1424] border-[#2d4270] opacity-75'
                  }`}
                >
                  <PixelBadgeIcon type={badge.icon} unlocked={unlocked} />
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-pixel text-xs text-[#e0f2fe]">
                      {badge.title}
                    </p>
                    <p className="font-clean text-xs text-[#93b4d8] leading-snug">
                      {unlocked ? badge.description : badge.requirementText}
                    </p>
                    <p
                      className={`font-clean text-[11px] font-semibold pt-0.5 ${
                        unlocked ? 'text-[#4fc3f7]' : 'text-[#7a97bd]'
                      }`}
                    >
                      {unlocked ? 'Desbloqueada' : 'Bloqueada'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Visited Viewpoints Checklist */}
        <section
          className={`${
            forceMobileLayout ? '' : 'lg:col-span-5'
          } pixel-window p-4 sm:p-5 space-y-4`}
        >
          <div className="space-y-1">
            <h2 className="font-pixel text-base text-[#e0f2fe]">
              Miradores visitados
            </h2>
            <p className="font-clean text-xs text-[#93b4d8]">
              Marca los lugares donde ya hayas visto caer la noche.
            </p>
          </div>
          <ul className="space-y-2">
            {viewpoints.map((vp) => {
              const visited = visitedViewpointIds.includes(vp.id);
              return (
                <li key={vp.id}>
                  <button
                    type="button"
                    onClick={() => onToggleVisited(vp.id)}
                    aria-pressed={visited}
                    className={`w-full min-h-[46px] px-3 py-2 border-2 flex items-center justify-between gap-3 text-left transition-colors ${
                      visited
                        ? 'bg-[#111a2e] border-[#4fc3f7] text-[#e0f2fe]'
                        : 'bg-[#0d1424] border-[#2d4270] text-[#93b4d8] hover:border-[#4fc3f7]/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-clean text-sm font-semibold truncate">
                        {vp.name}
                      </p>
                      <p className="font-clean text-xs text-[#93b4d8] truncate">
                        {vp.zone} · {vp.elevationM} m
                      </p>
                    </div>
                    <span
                      className={`w-6 h-6 border-2 flex items-center justify-center shrink-0 ${
                        visited
                          ? 'bg-[#4fc3f7] border-[#0a0e17] text-[#0a0e17]'
                          : 'bg-[#0a0e17] border-[#2d4270]'
                      }`}
                    >
                      {visited && <Check className="w-4 h-4 stroke-[3]" />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* User Plans Tabs */}
      <section className="pixel-window p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-pixel text-base text-[#e0f2fe]">
            Mis quedadas
          </h2>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                { id: 'joined', label: `Apuntados (${joinedPlans.length})` },
                { id: 'created', label: `Creados (${createdPlans.length})` },
                { id: 'saved', label: `Guardados (${savedPlans.length})` },
              ] as { id: ProfileTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3 py-1.5 font-pixel text-[11px] border-2 whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#4fc3f7] text-[#0a0e17] border-[#0b2239]'
                    : 'bg-[#111a2e] text-[#e0f2fe] border-[#2d4270] hover:border-[#4fc3f7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {displayedPlans.length === 0 ? (
          <p className="font-clean text-sm text-[#93b4d8] py-4">
            No tienes planes en esta lista todavía.
          </p>
        ) : (
          <div
            className={`grid grid-cols-1 ${
              forceMobileLayout ? '' : 'md:grid-cols-2'
            } gap-3.5`}
          >
            {displayedPlans.map((plan) => {
              const isJoined = plan.attendees.some((a) => a.id === user.id);
              return (
                <div
                  key={plan.id}
                  className="p-4 bg-[#111a2e] border-2 border-[#2d4270] flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-clean text-xs text-[#81d4fa] tabular-nums">
                      {plan.category} · {plan.dateLabel}, {plan.time}
                    </p>
                    <h3 className="font-pixel text-sm text-[#e0f2fe] mt-1">
                      {plan.viewpointName}
                    </h3>
                    <p className="font-clean text-sm text-[#93b4d8] mt-0.5">
                      {plan.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-[#2d4270]">
                    <button
                      type="button"
                      onClick={() => onOpenChat(plan.id)}
                      className="pixel-btn-secondary flex-1 sm:flex-none min-h-[40px] px-3 py-1.5 text-[11px] flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Ver chat</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleJoin(plan.id)}
                      className={`pixel-btn flex-1 sm:flex-none min-h-[40px] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap ${
                        isJoined
                          ? 'bg-[#1a2642] text-[#4fc3f7] border-[#4fc3f7]'
                          : 'bg-[#4fc3f7] text-[#0a0e17]'
                      }`}
                    >
                      {isJoined ? 'Salir' : 'Unirme'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
