import React, { useState } from 'react';
import { Crown, Headphones, Star } from 'lucide-react';
import { AVATAR_OPTIONS, SHOP_ITEMS } from '../../data/gamificationData';

interface UserAvatarProps {
  avatarId: string;
  frameId: string;
  accessoryId?: string | null;
  username?: string;
  googleAvatarUrl?: string | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  avatarId,
  frameId,
  accessoryId,
  username,
  googleAvatarUrl,
  size = 'md',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const avatar = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  const frame = SHOP_ITEMS.find((i) => i.id === frameId);
  const frameClass = frame?.previewValue ?? 'ring-slate-500/60';

  const sizeMap = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
    xl: 'h-20 w-20 text-2xl',
  };

  const initials = username
    ? username
        .split(/\s+/)
        .map((p) => p.replace(/[^a-zA-Z0-9\u00C0-\u024F\u1E00-\u1EFF]/g, '')[0] ?? '')
        .filter(Boolean)
        .join('')
        .slice(0, 2)
        .toUpperCase() || avatar.initials
    : avatar.initials;

  const showGoogleImg = Boolean(googleAvatarUrl && !imgFailed);

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`${sizeMap[size]} flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${avatar.gradient} font-bold tracking-tight text-white ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-950 ${frameClass}`}
      >
        {showGoogleImg ? (
          <img
            src={googleAvatarUrl!}
            alt={username ?? 'Avatar'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      {accessoryId && (
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 bg-slate-900 text-amber-400 shadow-sm dark:border-slate-700">
          {accessoryId === 'acc-crown' && <Crown className="h-3 w-3" />}
          {accessoryId === 'acc-headset' && <Headphones className="h-3 w-3 text-cyan-400" />}
          {accessoryId === 'acc-star' && <Star className="h-3 w-3 text-amber-300" />}
        </span>
      )}
    </div>
  );
};
