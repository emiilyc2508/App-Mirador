import React from 'react';
import { PixelAvatarId } from '../types';

interface AvatarProps {
  avatarId: PixelAvatarId;
  size?: number;
  className?: string;
}

export const AVATAR_OPTIONS: { id: PixelAvatarId; label: string }[] = [
  { id: 'scout', label: 'Explorador' },
  { id: 'stargazer', label: 'Astrónoma' },
  { id: 'barista', label: 'Café Nocturno' },
  { id: 'photographer', label: 'Cámara 8-bit' },
  { id: 'cyclist', label: 'Ruta Urbana' },
  { id: 'nightcat', label: 'Gato Lunar' },
];

export const PixelAvatar: React.FC<AvatarProps> = ({
  avatarId,
  size = 40,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`shrink-0 bg-[#111a2e] border-2 border-[#2d4270] ${className}`}
      aria-hidden="true"
    >
      {avatarId === 'scout' && (
        <>
          <rect width="16" height="16" fill="#13203b" />
          <rect x="4" y="2" width="8" height="2" fill="#4fc3f7" />
          <rect x="3" y="4" width="10" height="2" fill="#2b7bb9" />
          <rect x="4" y="6" width="8" height="6" fill="#f3c6a5" />
          <rect x="5" y="8" width="2" height="2" fill="#0a0e17" />
          <rect x="9" y="8" width="2" height="2" fill="#0a0e17" />
          <rect x="7" y="10" width="2" height="1" fill="#d98b6c" />
          <rect x="3" y="12" width="10" height="4" fill="#2d4270" />
          <rect x="6" y="12" width="4" height="4" fill="#81d4fa" />
        </>
      )}
      {avatarId === 'stargazer' && (
        <>
          <rect width="16" height="16" fill="#0f172a" />
          <rect x="2" y="2" width="1" height="1" fill="#81d4fa" />
          <rect x="13" y="3" width="1" height="1" fill="#4fc3f7" />
          <rect x="4" y="3" width="8" height="3" fill="#5c4d9a" />
          <rect x="3" y="5" width="2" height="6" fill="#5c4d9a" />
          <rect x="11" y="5" width="2" height="6" fill="#5c4d9a" />
          <rect x="5" y="6" width="6" height="6" fill="#f5cfb3" />
          <rect x="5" y="8" width="2" height="2" fill="#4fc3f7" />
          <rect x="9" y="8" width="2" height="2" fill="#4fc3f7" />
          <rect x="7" y="8" width="2" height="1" fill="#2d4270" />
          <rect x="4" y="12" width="8" height="4" fill="#314b80" />
        </>
      )}
      {avatarId === 'barista' && (
        <>
          <rect width="16" height="16" fill="#17233c" />
          <rect x="4" y="3" width="8" height="3" fill="#8d5b4c" />
          <rect x="4" y="6" width="8" height="6" fill="#e6b89c" />
          <rect x="5" y="8" width="2" height="1" fill="#0a0e17" />
          <rect x="9" y="8" width="2" height="1" fill="#0a0e17" />
          <rect x="6" y="10" width="4" height="1" fill="#8d5b4c" />
          <rect x="3" y="12" width="10" height="4" fill="#1f3a5f" />
          <rect x="10" y="11" width="4" height="4" fill="#e0f2fe" />
          <rect x="11" y="12" width="2" height="2" fill="#4fc3f7" />
        </>
      )}
      {avatarId === 'photographer' && (
        <>
          <rect width="16" height="16" fill="#101a2e" />
          <rect x="4" y="2" width="8" height="3" fill="#1b2b4a" />
          <rect x="3" y="4" width="10" height="2" fill="#81d4fa" />
          <rect x="4" y="6" width="8" height="6" fill="#f1c2a0" />
          <rect x="5" y="8" width="2" height="2" fill="#0a0e17" />
          <rect x="9" y="8" width="2" height="2" fill="#0a0e17" />
          <rect x="3" y="12" width="10" height="4" fill="#2b3d63" />
          <rect x="5" y="12" width="6" height="3" fill="#0a0e17" />
          <rect x="7" y="13" width="2" height="2" fill="#4fc3f7" />
        </>
      )}
      {avatarId === 'cyclist' && (
        <>
          <rect width="16" height="16" fill="#131f38" />
          <rect x="3" y="2" width="10" height="3" fill="#4fc3f7" />
          <rect x="4" y="3" width="8" height="1" fill="#e0f2fe" />
          <rect x="4" y="5" width="8" height="7" fill="#eab696" />
          <rect x="4" y="7" width="8" height="2" fill="#0a0e17" />
          <rect x="5" y="7" width="2" height="1" fill="#81d4fa" />
          <rect x="9" y="7" width="2" height="1" fill="#81d4fa" />
          <rect x="3" y="12" width="10" height="4" fill="#264b73" />
          <rect x="6" y="13" width="4" height="2" fill="#4fc3f7" />
        </>
      )}
      {avatarId === 'nightcat' && (
        <>
          <rect width="16" height="16" fill="#0c1324" />
          <rect x="3" y="2" width="2" height="3" fill="#2d4270" />
          <rect x="11" y="2" width="2" height="3" fill="#2d4270" />
          <rect x="4" y="4" width="8" height="8" fill="#3a558c" />
          <rect x="3" y="6" width="10" height="5" fill="#3a558c" />
          <rect x="5" y="7" width="2" height="2" fill="#4fc3f7" />
          <rect x="9" y="7" width="2" height="2" fill="#4fc3f7" />
          <rect x="7" y="9" width="2" height="1" fill="#f9a8d4" />
          <rect x="4" y="12" width="8" height="4" fill="#233459" />
          <rect x="6" y="13" width="4" height="1" fill="#81d4fa" />
        </>
      )}
    </svg>
  );
};

export const PixelSkylineBanner: React.FC = () => {
  return (
    <svg
      viewBox="0 0 320 76"
      shapeRendering="crispEdges"
      className="w-full h-24 sm:h-28 md:h-32 block"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Night sky gradient bands */}
      <rect width="320" height="20" fill="#0a0e17" />
      <rect y="20" width="320" height="20" fill="#0f1729" />
      <rect y="40" width="320" height="18" fill="#15223d" />
      <rect y="58" width="320" height="18" fill="#1c2d4f" />

      {/* Crescent Moon */}
      <rect x="272" y="10" width="12" height="12" fill="#81d4fa" />
      <rect x="270" y="12" width="16" height="8" fill="#81d4fa" />
      <rect x="276" y="10" width="10" height="10" fill="#0a0e17" />
      <rect x="278" y="12" width="10" height="8" fill="#0a0e17" />

      {/* Twinkling Pixel Stars */}
      <rect x="24" y="12" width="2" height="2" fill="#e0f2fe" />
      <rect x="58" y="22" width="2" height="2" fill="#4fc3f7" />
      <rect x="92" y="8" width="2" height="2" fill="#81d4fa" />
      <rect x="134" y="16" width="2" height="2" fill="#e0f2fe" />
      <rect x="176" y="10" width="2" height="2" fill="#4fc3f7" />
      <rect x="218" y="24" width="2" height="2" fill="#81d4fa" />
      <rect x="246" y="12" width="2" height="2" fill="#e0f2fe" />
      <rect x="304" y="28" width="2" height="2" fill="#4fc3f7" />
      <rect x="112" y="30" width="1" height="1" fill="#e0f2fe" />
      <rect x="198" y="18" width="1" height="1" fill="#e0f2fe" />

      {/* Distant mountain ridge */}
      <rect x="0" y="50" width="36" height="26" fill="#111a2e" />
      <rect x="10" y="44" width="20" height="6" fill="#111a2e" />
      <rect x="36" y="54" width="44" height="22" fill="#111a2e" />
      <rect x="80" y="48" width="52" height="28" fill="#111a2e" />
      <rect x="94" y="42" width="24" height="6" fill="#111a2e" />
      <rect x="132" y="56" width="60" height="20" fill="#111a2e" />
      <rect x="192" y="46" width="58" height="30" fill="#111a2e" />
      <rect x="206" y="40" width="26" height="6" fill="#111a2e" />
      <rect x="250" y="52" width="70" height="24" fill="#111a2e" />

      {/* Distant city lights */}
      <rect x="150" y="58" width="8" height="18" fill="#0d1526" />
      <rect x="152" y="60" width="2" height="2" fill="#4fc3f7" />
      <rect x="154" y="64" width="2" height="2" fill="#81d4fa" />
      <rect x="162" y="54" width="10" height="22" fill="#0d1526" />
      <rect x="164" y="58" width="2" height="2" fill="#fbbf24" />
      <rect x="168" y="62" width="2" height="2" fill="#4fc3f7" />
      <rect x="176" y="60" width="8" height="16" fill="#0d1526" />
      <rect x="178" y="63" width="2" height="2" fill="#81d4fa" />

      {/* Foreground viewpoint cliff & wooden railing */}
      <rect x="0" y="64" width="126" height="12" fill="#0a0e17" />
      <rect x="12" y="58" width="100" height="2" fill="#2d4270" />
      <rect x="16" y="60" width="4" height="4" fill="#2d4270" />
      <rect x="44" y="60" width="4" height="4" fill="#2d4270" />
      <rect x="72" y="60" width="4" height="4" fill="#2d4270" />
      <rect x="100" y="60" width="4" height="4" fill="#2d4270" />

      {/* Cozy lantern & two pixel friends at the lookout */}
      <rect x="54" y="52" width="4" height="6" fill="#fbbf24" />
      <rect x="53" y="51" width="6" height="1" fill="#4fc3f7" />
      <rect x="34" y="51" width="4" height="7" fill="#4fc3f7" />
      <rect x="34" y="48" width="4" height="3" fill="#f3c6a5" />
      <rect x="41" y="52" width="4" height="6" fill="#81d4fa" />
      <rect x="41" y="49" width="4" height="3" fill="#e6b89c" />

      {/* Pine silhouettes */}
      <rect x="286" y="58" width="4" height="18" fill="#0a0e17" />
      <rect x="282" y="54" width="12" height="4" fill="#0f2338" />
      <rect x="284" y="50" width="8" height="4" fill="#132c47" />
      <rect x="286" y="46" width="4" height="4" fill="#1a3b5c" />
    </svg>
  );
};

export const PixelViewpointMiniScene: React.FC<{
  variant: 'city' | 'mountain' | 'coast' | 'forest' | 'observatory';
}> = ({ variant }) => {
  return (
    <svg
      viewBox="0 0 96 44"
      shapeRendering="crispEdges"
      className="w-full h-24 block border-2 border-[#2d4270] bg-[#0a0e17]"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="96" height="22" fill="#0a0e17" />
      <rect y="22" width="96" height="22" fill="#13203b" />
      <rect x="12" y="6" width="2" height="2" fill="#81d4fa" />
      <rect x="42" y="4" width="2" height="2" fill="#e0f2fe" />
      <rect x="78" y="8" width="6" height="6" fill="#4fc3f7" />
      <rect x="80" y="8" width="4" height="4" fill="#0a0e17" />
      {variant === 'city' && (
        <>
          <rect x="8" y="24" width="10" height="20" fill="#1a2642" />
          <rect x="10" y="27" width="2" height="2" fill="#4fc3f7" />
          <rect x="22" y="18" width="14" height="26" fill="#213257" />
          <rect x="25" y="22" width="2" height="2" fill="#fbbf24" />
          <rect x="30" y="26" width="2" height="2" fill="#4fc3f7" />
          <rect x="42" y="22" width="12" height="22" fill="#1a2642" />
          <rect x="45" y="25" width="2" height="2" fill="#81d4fa" />
          <rect x="60" y="26" width="16" height="18" fill="#1b2a4a" />
          <rect x="64" y="29" width="2" height="2" fill="#fbbf24" />
        </>
      )}
      {variant === 'mountain' && (
        <>
          <rect x="0" y="28" width="96" height="16" fill="#0f182c" />
          <rect x="14" y="20" width="26" height="8" fill="#1a2947" />
          <rect x="22" y="14" width="10" height="6" fill="#22365e" />
          <rect x="48" y="18" width="32" height="10" fill="#172440" />
          <rect x="58" y="12" width="12" height="6" fill="#22365e" />
          <rect x="63" y="8" width="2" height="4" fill="#4fc3f7" />
        </>
      )}
      {variant === 'coast' && (
        <>
          <rect x="0" y="28" width="96" height="16" fill="#0e2440" />
          <rect x="16" y="32" width="14" height="2" fill="#4fc3f7" />
          <rect x="50" y="35" width="20" height="2" fill="#81d4fa" />
          <rect x="76" y="30" width="12" height="2" fill="#4fc3f7" />
          <rect x="0" y="24" width="34" height="6" fill="#1a2642" />
        </>
      )}
      {variant === 'forest' && (
        <>
          <rect x="0" y="32" width="96" height="12" fill="#0c1526" />
          <rect x="12" y="20" width="6" height="12" fill="#18324d" />
          <rect x="28" y="16" width="8" height="16" fill="#1f3e5e" />
          <rect x="52" y="18" width="8" height="14" fill="#18324d" />
          <rect x="70" y="22" width="6" height="10" fill="#1f3e5e" />
        </>
      )}
      {variant === 'observatory' && (
        <>
          <rect x="0" y="30" width="96" height="14" fill="#10192e" />
          <rect x="34" y="20" width="28" height="12" fill="#233459" />
          <rect x="38" y="14" width="20" height="6" fill="#4fc3f7" />
          <rect x="52" y="10" width="8" height="4" fill="#81d4fa" />
        </>
      )}
    </svg>
  );
};

export const PixelBadgeIcon: React.FC<{
  type: 'sunset' | 'moon' | 'compass' | 'coffee' | 'lantern' | 'star';
  unlocked: boolean;
}> = ({ type, unlocked }) => {
  const accent = unlocked ? '#4fc3f7' : '#3a4c73';
  const hi = unlocked ? '#81d4fa' : '#4d618f';
  const warm = unlocked ? '#fbbf24' : '#4d618f';

  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect width="16" height="16" fill="#0d1424" />
      <rect x="1" y="1" width="14" height="14" fill="none" stroke={accent} strokeWidth="1" />
      {type === 'sunset' && (
        <>
          <rect x="5" y="4" width="6" height="5" fill={warm} />
          <rect x="4" y="6" width="8" height="3" fill={warm} />
          <rect x="2" y="9" width="12" height="2" fill={accent} />
          <rect x="2" y="11" width="12" height="3" fill="#1a2642" />
        </>
      )}
      {type === 'moon' && (
        <>
          <rect x="5" y="4" width="6" height="8" fill={hi} />
          <rect x="4" y="5" width="8" height="6" fill={hi} />
          <rect x="7" y="4" width="5" height="6" fill="#0d1424" />
          <rect x="11" y="10" width="2" height="2" fill={accent} />
        </>
      )}
      {type === 'compass' && (
        <>
          <rect x="4" y="4" width="8" height="8" fill="#1a2642" />
          <rect x="7" y="3" width="2" height="5" fill={accent} />
          <rect x="7" y="8" width="2" height="5" fill="#e0f2fe" />
          <rect x="6" y="7" width="4" height="2" fill={hi} />
        </>
      )}
      {type === 'coffee' && (
        <>
          <rect x="4" y="7" width="7" height="6" fill="#e0f2fe" />
          <rect x="11" y="8" width="2" height="4" fill={hi} />
          <rect x="5" y="8" width="5" height="2" fill={warm} />
          <rect x="6" y="4" width="1" height="2" fill={accent} />
          <rect x="9" y="3" width="1" height="3" fill={accent} />
        </>
      )}
      {type === 'lantern' && (
        <>
          <rect x="6" y="3" width="4" height="2" fill={accent} />
          <rect x="5" y="5" width="6" height="6" fill={warm} />
          <rect x="6" y="6" width="4" height="4" fill="#fef08a" />
          <rect x="5" y="11" width="6" height="2" fill={accent} />
        </>
      )}
      {type === 'star' && (
        <>
          <rect x="7" y="3" width="2" height="10" fill={hi} />
          <rect x="3" y="7" width="10" height="2" fill={hi} />
          <rect x="5" y="5" width="6" height="6" fill={accent} />
          <rect x="7" y="7" width="2" height="2" fill="#e0f2fe" />
        </>
      )}
    </svg>
  );
};
