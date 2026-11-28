import { useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Sparkles,
} from 'lucide-react';
import type { PersonProfile, ProfileTheme } from '../types/profile';
import { PortraitImage } from './PortraitImage';

interface ProfileDetailViewProps {
  profile: PersonProfile;
  theme: ProfileTheme;
  currentIndex: number;
  totalCount: number;
  onBack: () => void;
  onStepProfile: (direction: -1 | 1) => void;
}

export function ProfileDetailView({
  profile,
  theme,
  currentIndex,
  totalCount,
  onBack,
  onStepProfile,
}: ProfileDetailViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const themeVars = {
    '--theme-primary': theme.primary,
    '--theme-secondary': theme.secondary,
    '--theme-accent': theme.accent,
    '--theme-on-primary': theme.onPrimary,
    '--theme-bg-start': theme.bgStart,
    '--theme-bg-mid': theme.bgMid,
    '--theme-bg-end': theme.bgEnd,
    '--theme-surface': theme.surface,
    '--theme-surface-elevated': theme.surfaceElevated,
    '--theme-heading': theme.heading,
    '--theme-text': theme.text,
    '--theme-muted': theme.muted,
    '--theme-border': theme.border,
    '--theme-border-strong': theme.borderStrong,
    '--theme-pill-bg': theme.pillBg,
    '--theme-pill-text': theme.pillText,
    '--theme-glow-soft': theme.glowSoft,
    '--theme-glow-accent': theme.glowAccent,
  } as CSSProperties;

  return (
    <div className="detail-shell" style={themeVars}>
      <div className="detail-ambient" aria-hidden="true">
        <div className="detail-orb detail-orb--one" />
        <div className="detail-orb detail-orb--two" />
        <div className="detail-grid-pattern" />
      </div>

      <div className="detail-container">
        {/* Top Navigation Bar */}
        <header className="detail-topbar">
          <button
            type="button"
            className="back-button"
            onClick={onBack}
            aria-label="Back to Gallery"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to Gallery</span>
          </button>

          <div className="detail-topbar__right">
            <div
              className="palette-badge"
              title="Color theme dynamically extracted from this photograph"
            >
              <Palette size={14} aria-hidden="true" />
              <span className="palette-badge__label">{theme.colorName}</span>
              <span className="palette-badge__swatches" aria-label="Extracted palette colors">
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: theme.primary }}
                  title={`Primary: ${theme.primary}`}
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: theme.secondary }}
                  title={`Secondary: ${theme.secondary}`}
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: theme.accent }}
                  title={`Accent: ${theme.accent}`}
                />
              </span>
            </div>

            <div className="stepper-group" aria-label="Switch person profile">
              <button
                type="button"
                className="stepper-button"
                onClick={() => onStepProfile(-1)}
                aria-label="Previous person"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <span className="stepper-count">
                {currentIndex + 1} / {totalCount}
              </span>
              <button
                type="button"
                className="stepper-button"
                onClick={() => onStepProfile(1)}
                aria-label="Next person"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="detail-hero">
          <div className="detail-hero__photo-col">
            <div className="detail-photo-card">
              <PortraitImage
                src={profile.photoUrl}
                alt={profile.photoAlt}
                name={profile.name}
                fallbackPrimary={profile.fallbackThemeSeeds.primary}
                fallbackSecondary={profile.fallbackThemeSeeds.secondary}
                priority
                className="detail-portrait"
              />
              <div className="detail-photo-caption">
                <span>{profile.photoCredit}</span>
                <span className="detail-photo-caption__hex">
                  {theme.primary.toUpperCase()} · {theme.secondary.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          <div className="detail-hero__info-col">
            <div className="detail-eyebrow-row">
              <span className="detail-dept-pill">{profile.department}</span>
              <span className="detail-location-pill">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <h1 className="detail-name">{profile.name}</h1>
            <p className="detail-role">{profile.role}</p>

            <blockquote className="detail-quote">“{profile.personalQuote}”</blockquote>

            <p className="detail-lead">{profile.shortIntro}</p>

            {/* Primary Actions & Socials */}
            <div className="detail-actions">
              <a href={`mailto:${profile.contact.email}`} className="primary-action-btn">
                <Mail size={16} aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <button
                type="button"
                className="secondary-action-btn"
                onClick={handleCopyEmail}
              >
                {copiedEmail ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Live Palette Breakdown Strip */}
            <div className="theme-readout">
              <div className="theme-readout__item">
                <span className="theme-readout__chip" style={{ backgroundColor: theme.primary }} />
                <div>
                  <span className="theme-readout__key">Primary</span>
                  <span className="theme-readout__val">{theme.primary.toUpperCase()}</span>
                </div>
              </div>
              <div className="theme-readout__item">
                <span className="theme-readout__chip" style={{ backgroundColor: theme.secondary }} />
                <div>
                  <span className="theme-readout__key">Secondary</span>
                  <span className="theme-readout__val">{theme.secondary.toUpperCase()}</span>
                </div>
              </div>
              <div className="theme-readout__item">
                <span className="theme-readout__chip" style={{ backgroundColor: theme.accent }} />
                <div>
                  <span className="theme-readout__key">Accent</span>
                  <span className="theme-readout__val">{theme.accent.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Bento Grid */}
        <div className="detail-sections-grid">
          {/* About Section */}
          <section className="detail-panel detail-panel--about" aria-labelledby="about-heading">
            <div className="detail-panel__header">
              <span className="section-icon">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <h2 id="about-heading">About</h2>
            </div>
            <div className="detail-about-copy">
              {profile.about.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="expertise-bars">
              {profile.expertiseAreas.map((area) => (
                <div key={area.label} className="expertise-bar-item">
                  <div className="expertise-bar-item__label">
                    <span>{area.label}</span>
                    <span>{area.level}%</span>
                  </div>
                  <div className="expertise-bar-track">
                    <div
                      className="expertise-bar-fill"
                      style={{ width: `${area.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Expertise */}
          <section className="detail-panel detail-panel--skills" aria-labelledby="skills-heading">
            <div className="detail-panel__header">
              <span className="section-icon">
                <Palette size={16} aria-hidden="true" />
              </span>
              <h2 id="skills-heading">Skills &amp; Expertise</h2>
            </div>
            <div className="skills-cloud">
              {profile.skills.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div className="contact-panel-inner">
              <h3 className="contact-subheading">Connect</h3>
              <div className="contact-links-list">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="contact-link-row"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{profile.contact.email}</span>
                  <ExternalLink size={13} className="contact-link-row__ext" aria-hidden="true" />
                </a>
                <a
                  href={profile.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row"
                >
                  <Globe size={15} aria-hidden="true" />
                  <span>{profile.contact.website.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink size={13} className="contact-link-row__ext" aria-hidden="true" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ExternalLink size={13} className="contact-link-row__ext" aria-hidden="true" />
                </a>
                <a
                  href={profile.contact.secondaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row"
                >
                  <Globe size={15} aria-hidden="true" />
                  <span>{profile.contact.secondaryLabel}</span>
                  <ExternalLink size={13} className="contact-link-row__ext" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* Experience Timeline */}
          <section className="detail-panel detail-panel--experience" aria-labelledby="exp-heading">
            <div className="detail-panel__header">
              <span className="section-icon">
                <Briefcase size={16} aria-hidden="true" />
              </span>
              <h2 id="exp-heading">Experience</h2>
            </div>

            <div className="timeline-list">
              {profile.experience.map((item) => (
                <div key={`${item.company}-${item.period}`} className="timeline-item">
                  <div className="timeline-item__marker" aria-hidden="true" />
                  <div className="timeline-item__top">
                    <h3>{item.role}</h3>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p className="timeline-company">
                    {item.company} · {item.location}
                  </p>
                  <p className="timeline-highlight">{item.highlight}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="detail-panel detail-panel--achievements" aria-labelledby="ach-heading">
            <div className="detail-panel__header">
              <span className="section-icon">
                <Award size={16} aria-hidden="true" />
              </span>
              <h2 id="ach-heading">Achievements</h2>
            </div>

            <div className="achievements-list">
              {profile.achievements.map((ach) => (
                <div key={ach.title} className="achievement-card">
                  <div className="achievement-card__header">
                    <h3>{ach.title}</h3>
                    <span className="achievement-year">{ach.year}</span>
                  </div>
                  <p>{ach.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Return Strip */}
        <footer className="detail-footer">
          <button type="button" className="back-button back-button--footer" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All 6 Profiles</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
