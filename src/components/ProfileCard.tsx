import type { CSSProperties, KeyboardEvent } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { PersonProfile, ProfileTheme } from '../types/profile';
import { PortraitImage } from './PortraitImage';

interface ProfileCardProps {
  profile: PersonProfile;
  theme: ProfileTheme;
  index: number;
  onSelect: (profileId: string) => void;
}

export function ProfileCard({ profile, theme, index, onSelect }: ProfileCardProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(profile.id);
    }
  };

  const cardVars = {
    '--card-primary': theme.primary,
    '--card-secondary': theme.secondary,
    '--card-accent': theme.accent,
    '--card-pill-bg': theme.pillBg,
    '--card-pill-text': theme.pillText,
    '--card-border': theme.border,
    '--card-glow': theme.glowSoft,
    '--stagger-delay': `${index * 65}ms`,
  } as CSSProperties;

  return (
    <article
      className="profile-card"
      style={cardVars}
      onClick={() => onSelect(profile.id)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View profile for ${profile.name}, ${profile.role}`}
    >
      <div className="profile-card__media">
        <PortraitImage
          src={profile.photoUrl}
          alt={profile.photoAlt}
          name={profile.name}
          fallbackPrimary={profile.fallbackThemeSeeds.primary}
          fallbackSecondary={profile.fallbackThemeSeeds.secondary}
          priority
        />
        <div className="profile-card__scrim" aria-hidden="true" />
        <div className="profile-card__palette-chip" aria-hidden="true">
          <span className="swatch-dot" style={{ backgroundColor: theme.primary }} />
          <span className="swatch-dot" style={{ backgroundColor: theme.secondary }} />
          <span className="swatch-dot" style={{ backgroundColor: theme.accent }} />
          <span className="palette-chip-label">{theme.colorName}</span>
        </div>
      </div>

      <div className="profile-card__body">
        <div className="profile-card__meta">
          <span className="profile-card__dept">{profile.department}</span>
          <span className="profile-card__location">
            <MapPin size={12} aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <h2 className="profile-card__name">{profile.name}</h2>
        <p className="profile-card__role">{profile.role}</p>
        <p className="profile-card__intro">{profile.shortIntro}</p>

        <div className="profile-card__footer">
          <span className="view-profile-cta">
            <span>View Profile</span>
            <ArrowUpRight size={16} className="view-profile-cta__icon" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
