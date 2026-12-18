import React from 'react';
import {
  Compass,
  MessageSquare,
  Monitor,
  PlusSquare,
  Radar,
  Smartphone,
  User,
} from 'lucide-react';
import { NavSection, UserProfile } from '../types';
import { PixelAvatar } from './PixelArt';

interface NavigationProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  user: UserProfile;
  joinedPlansCount: number;
  onOpenAuth: () => void;
  forceMobileLayout?: boolean;
  onToggleMobilePreview?: () => void;
}

const NAV_ITEMS: {
  id: NavSection;
  desktopLabel: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'explore', desktopLabel: 'Explorar', mobileLabel: 'Explorar', icon: Compass },
  { id: 'create', desktopLabel: 'Crear Plan', mobileLabel: 'Crear', icon: PlusSquare },
  { id: 'chat', desktopLabel: 'Salas Chat', mobileLabel: 'Chat', icon: MessageSquare },
  { id: 'radar', desktopLabel: 'Mapa Radar', mobileLabel: 'Radar', icon: Radar },
  { id: 'profile', desktopLabel: 'Mi Perfil', mobileLabel: 'Perfil', icon: User },
];

export const MobileHeader: React.FC<{
  onNavigate: (section: NavSection) => void;
  user: UserProfile;
  onOpenAuth: () => void;
  onToggleMobilePreview?: () => void;
  isPreviewFrame?: boolean;
}> = ({
  onNavigate,
  user,
  onOpenAuth,
  onToggleMobilePreview,
  isPreviewFrame = false,
}) => (
  <header
    className={`${
      isPreviewFrame ? 'sticky top-0' : 'md:hidden sticky top-0'
    } z-30 min-h-[54px] pt-[env(safe-area-inset-top)] bg-[#111a2e]/95 border-b-2 border-[#2d4270] px-3.5 flex items-center justify-between gap-2`}
  >
    <button
      type="button"
      onClick={() => onNavigate('explore')}
      className="flex items-center gap-2 whitespace-nowrap shrink-0 min-h-[40px]"
    >
      <span className="w-2.5 h-2.5 bg-[#4fc3f7] inline-block" aria-hidden="true" />
      <span className="font-pixel text-base font-bold text-[#e0f2fe]">
        Miradoria
      </span>
    </button>

    <div className="flex items-center gap-2 shrink-0">
      {isPreviewFrame && onToggleMobilePreview && (
        <button
          type="button"
          onClick={onToggleMobilePreview}
          title="Volver a vista escritorio"
          className="min-h-[38px] px-2.5 py-1 bg-[#0d1424] border-2 border-[#2d4270] hover:border-[#4fc3f7] text-[#81d4fa] font-pixel text-[10px] flex items-center gap-1.5 whitespace-nowrap"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Escritorio</span>
        </button>
      )}

      <button
        type="button"
        onClick={user.isGuest ? onOpenAuth : () => onNavigate('profile')}
        className="min-h-[38px] flex items-center gap-2 px-2.5 py-1 bg-[#1a2642] border-2 border-[#2d4270] text-xs text-[#e0f2fe] shrink-0"
      >
        <PixelAvatar avatarId={user.avatarId} size={22} />
        <span className="font-pixel text-[11px] max-w-[96px] truncate">
          {user.isGuest ? 'Entrar' : user.username}
        </span>
      </button>
    </div>
  </header>
);

export const MobileBottomNav: React.FC<{
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  joinedPlansCount: number;
  isPreviewFrame?: boolean;
}> = ({
  activeSection,
  onNavigate,
  joinedPlansCount,
  isPreviewFrame = false,
}) => (
  <nav
    aria-label="Navegación móvil"
    className={`${
      isPreviewFrame
        ? 'sticky bottom-0 left-0 right-0'
        : 'md:hidden fixed bottom-0 left-0 right-0'
    } z-40 bg-[#111a2e] border-t-2 border-[#2d4270] grid grid-cols-5 items-stretch px-1 pb-[env(safe-area-inset-bottom)]`}
  >
    {NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const isActive = activeSection === item.id;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigate(item.id)}
          className={`min-h-[58px] flex flex-col items-center justify-center gap-1 px-1 border-t-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#4fc3f7] ${
            isActive
              ? 'border-[#4fc3f7] text-[#4fc3f7] bg-[#1a2642]/50'
              : 'border-transparent text-[#93b4d8] hover:text-[#e0f2fe]'
          }`}
        >
          <div className="relative">
            <Icon className="w-5 h-5" />
            {item.id === 'chat' && joinedPlansCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 font-pixel text-[9px] text-[#81d4fa] tabular-nums">
                {joinedPlansCount}
              </span>
            )}
          </div>
          <span className="font-pixel text-[10px] leading-none whitespace-nowrap">
            {item.mobileLabel}
          </span>
        </button>
      );
    })}
  </nav>
);

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  onNavigate,
  user,
  joinedPlansCount,
  onOpenAuth,
  forceMobileLayout = false,
  onToggleMobilePreview,
}) => {
  if (forceMobileLayout) {
    return (
      <MobileHeader
        onNavigate={onNavigate}
        user={user}
        onOpenAuth={onOpenAuth}
        onToggleMobilePreview={onToggleMobilePreview}
        isPreviewFrame
      />
    );
  }

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#111a2e] border-r-2 border-[#2d4270] z-30">
        <div className="p-5 border-b-2 border-[#2d4270]">
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="flex items-center gap-3 text-left w-full group focus-visible:outline-2 focus-visible:outline-[#4fc3f7]"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 16 16"
              shapeRendering="crispEdges"
              className="shrink-0 bg-[#0a0e17] border-2 border-[#2d4270]"
              aria-hidden="true"
            >
              <rect width="16" height="16" fill="#0a0e17" />
              <rect x="4" y="3" width="6" height="8" fill="#81d4fa" />
              <rect x="3" y="4" width="8" height="6" fill="#81d4fa" />
              <rect x="6" y="3" width="5" height="6" fill="#0a0e17" />
              <rect x="11" y="10" width="2" height="2" fill="#4fc3f7" />
              <rect x="2" y="12" width="12" height="2" fill="#2d4270" />
            </svg>
            <span className="font-pixel text-lg font-bold tracking-tight text-[#e0f2fe] group-hover:text-[#4fc3f7] transition-colors whitespace-nowrap">
              Miradoria
            </span>
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full min-h-[46px] px-3.5 py-2.5 flex items-center justify-between text-left border-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#4fc3f7] ${
                  isActive
                    ? 'bg-[#1a2642] border-[#4fc3f7] text-[#4fc3f7] shadow-[0_3px_0_0_#082038]'
                    : 'bg-transparent border-transparent text-[#e0f2fe] hover:bg-[#1a2642]/70 hover:border-[#2d4270]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="font-pixel text-xs tracking-wide whitespace-nowrap truncate">
                    {item.desktopLabel}
                  </span>
                </span>
                {item.id === 'chat' && joinedPlansCount > 0 && (
                  <span className="font-pixel text-[11px] tabular-nums text-[#81d4fa] ml-2 shrink-0">
                    {joinedPlansCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t-2 border-[#2d4270] bg-[#0d1424] space-y-2.5">
          <div className="flex items-center gap-3">
            <PixelAvatar avatarId={user.avatarId} size={40} />
            <div className="min-w-0 flex-1">
              <p className="font-pixel text-xs text-[#e0f2fe] truncate">
                {user.username}
              </p>
              <p className="text-xs text-[#93b4d8] truncate">
                {user.neighborhood}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={user.isGuest ? onOpenAuth : () => onNavigate('profile')}
            className="w-full min-h-[40px] px-3 py-2 text-xs pixel-btn-secondary whitespace-nowrap"
          >
            {user.isGuest ? 'Crear ficha' : 'Ver mi ficha'}
          </button>
          {onToggleMobilePreview && (
            <button
              type="button"
              onClick={onToggleMobilePreview}
              className="w-full min-h-[38px] px-3 py-1.5 bg-[#111a2e] border border-[#2d4270] hover:border-[#4fc3f7] text-[#81d4fa] font-pixel text-[11px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>Probar vista móvil</span>
            </button>
          )}
        </div>
      </aside>

      {/* Native Mobile Header & Bottom Bar */}
      <MobileHeader
        onNavigate={onNavigate}
        user={user}
        onOpenAuth={onOpenAuth}
      />
      <MobileBottomNav
        activeSection={activeSection}
        onNavigate={onNavigate}
        joinedPlansCount={joinedPlansCount}
      />
    </>
  );
};
