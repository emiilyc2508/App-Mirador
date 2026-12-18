import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PixelAvatarId, UserProfile } from '../types';
import { AVATAR_OPTIONS, PixelAvatar } from './PixelArt';

interface AuthModalProps {
  isOpen: boolean;
  initialUser: UserProfile;
  isFirstTimePrompt: boolean;
  onSaveProfile: (profile: UserProfile) => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialUser,
  isFirstTimePrompt,
  onSaveProfile,
  onClose,
}) => {
  const [username, setUsername] = useState(
    initialUser.isGuest ? '' : initialUser.username
  );
  const [avatarId, setAvatarId] = useState<PixelAvatarId>(initialUser.avatarId);
  const [neighborhood, setNeighborhood] = useState(
    initialUser.isGuest ? '' : initialUser.neighborhood
  );
  const [bio, setBio] = useState(
    initialUser.isGuest
      ? 'Buscando atardeceres tranquilos y buenas vistas cerca de mi barrio.'
      : initialUser.bio
  );
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg('Elige un nombre de usuario para tu ficha.');
      return;
    }
    setErrorMsg('');
    onSaveProfile({
      id: initialUser.id === 'guest' ? `user-${Date.now()}` : initialUser.id,
      username: username.trim(),
      avatarId,
      neighborhood: neighborhood.trim() || 'Centro',
      bio: bio.trim() || 'Explorando miradores locales.',
      isGuest: false,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#05080f]/85 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="pixel-window w-full max-w-lg p-5 sm:p-6 space-y-5 my-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="auth-modal-title"
              className="font-pixel text-lg text-[#e0f2fe]"
            >
              {isFirstTimePrompt
                ? 'Bienvenido a Miradoria'
                : 'Tu ficha de explorador'}
            </h2>
            <p className="font-clean text-sm text-[#93b4d8]">
              {isFirstTimePrompt
                ? 'Crea tu perfil en segundos para unirte a quedadas y chatear en los miradores.'
                : 'Actualiza tu avatar, zona o bio cuando quieras.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center border-2 border-[#2d4270] bg-[#111a2e] text-[#93b4d8] hover:text-[#e0f2fe] hover:border-[#4fc3f7]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="p-2.5 bg-[#0a0e17] border-2 border-[#fbbf24] font-clean text-xs text-[#fde68a]"
            >
              {errorMsg}
            </div>
          )}

          {/* Avatar Selector */}
          <div className="space-y-2">
            <span className="block font-pixel text-xs text-[#81d4fa]">
              Elige tu avatar pixel art
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {AVATAR_OPTIONS.map((option) => {
                const selected = avatarId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setAvatarId(option.id)}
                    aria-pressed={selected}
                    className={`p-2 border-2 flex flex-col items-center gap-1.5 transition-colors ${
                      selected
                        ? 'bg-[#111a2e] border-[#4fc3f7] shadow-[0_3px_0_0_#082038]'
                        : 'bg-[#0d1424] border-[#2d4270] hover:border-[#4fc3f7]/60'
                    }`}
                  >
                    <PixelAvatar avatarId={option.id} size={40} />
                    <span className="font-clean text-[10px] text-[#e0f2fe] truncate w-full text-center">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label
                htmlFor="auth-username"
                className="block font-pixel text-xs text-[#81d4fa]"
              >
                Nombre de usuario
              </label>
              <input
                id="auth-username"
                type="text"
                maxLength={24}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ej. Alex Nocturno"
                className="pixel-input w-full min-h-[42px] px-3 py-2 text-base md:text-sm font-clean"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="auth-neighborhood"
                className="block font-pixel text-xs text-[#81d4fa]"
              >
                Zona o barrio
              </label>
              <input
                id="auth-neighborhood"
                type="text"
                maxLength={32}
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Ej. Gràcia / El Carmel"
                className="pixel-input w-full min-h-[42px] px-3 py-2 text-base md:text-sm font-clean"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="auth-bio"
              className="block font-pixel text-xs text-[#81d4fa]"
            >
              Breve bio
            </label>
            <textarea
              id="auth-bio"
              rows={2}
              maxLength={140}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Qué te gusta llevar a los miradores..."
              className="pixel-input w-full px-3 py-2 text-base md:text-sm font-clean"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            {isFirstTimePrompt && (
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn-secondary min-h-[44px] px-4 py-2 text-xs whitespace-nowrap"
              >
                Explorar primero
              </button>
            )}
            <button
              type="submit"
              className="pixel-btn min-h-[44px] px-5 py-2.5 bg-[#4fc3f7] text-[#0a0e17] text-xs font-bold whitespace-nowrap"
            >
              {isFirstTimePrompt ? 'Entrar al club' : 'Guardar cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
