import { useCallback, useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PROFILES } from './data/profiles';
import type { ProfileTheme } from './types/profile';
import { buildThemeFromColors, extractThemeFromImage } from './utils/colorExtractor';
import { ProfileCard } from './components/ProfileCard';
import { ProfileDetailView } from './components/ProfileDetailView';

function buildInitialThemes(): Record<string, ProfileTheme> {
  const map: Record<string, ProfileTheme> = {};
  for (const profile of PROFILES) {
    map[profile.id] = buildThemeFromColors(
      profile.fallbackThemeSeeds.primary,
      profile.fallbackThemeSeeds.secondary,
      profile.fallbackThemeSeeds.accent,
      false
    );
  }
  return map;
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [themesById, setThemesById] = useState<Record<string, ProfileTheme>>(buildInitialThemes);

  // Extract live dominant palettes from each photograph via HTML5 Canvas
  useEffect(() => {
    let cancelled = false;

    Promise.all(
      PROFILES.map(async (profile) => {
        const theme = await extractThemeFromImage(profile.photoUrl, profile.fallbackThemeSeeds);
        return [profile.id, theme] as const;
      })
    ).then((entries) => {
      if (cancelled) return;
      setThemesById((prev) => {
        const next = { ...prev };
        for (const [id, theme] of entries) {
          next[id] = theme;
        }
        return next;
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedIndex = useMemo(
    () => (selectedId ? PROFILES.findIndex((p) => p.id === selectedId) : -1),
    [selectedId]
  );

  const selectedProfile = selectedIndex >= 0 ? PROFILES[selectedIndex] : null;

  const handleSelectProfile = useCallback((id: string) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToGallery = useCallback(() => {
    setSelectedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStepProfile = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) return;
      const nextIdx = (selectedIndex + direction + PROFILES.length) % PROFILES.length;
      setSelectedId(PROFILES[nextIdx].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedIndex]
  );

  // Allow Escape key to return to the gallery when viewing a detail profile
  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleBackToGallery();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, handleBackToGallery]);

  if (selectedProfile) {
    const activeTheme = themesById[selectedProfile.id];
    return (
      <main className="app-root app-root--detail">
        <ProfileDetailView
          key={selectedProfile.id}
          profile={selectedProfile}
          theme={activeTheme}
          currentIndex={selectedIndex}
          totalCount={PROFILES.length}
          onBack={handleBackToGallery}
          onStepProfile={handleStepProfile}
        />
      </main>
    );
  }

  return (
    <main className="app-root app-root--gallery">
      <div className="gallery-ambient" aria-hidden="true">
        <div className="gallery-glow gallery-glow--left" />
        <div className="gallery-glow gallery-glow--right" />
      </div>

      <div className="gallery-container">
        <header className="gallery-header">
          <div className="gallery-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Northstar Studio Collective · 6 Profiles</span>
          </div>

          <h1 className="gallery-title">Meet Our People</h1>

          <p className="gallery-subtitle">
            Six multidisciplinary leaders shaping product strategy, design systems, visual computing,
            and sustainable engineering. Select any portrait to explore their story inside a color
            theme synthesized directly from their photograph.
          </p>
        </header>

        <section className="gallery-grid" aria-label="Team member profiles">
          {PROFILES.map((profile, index) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              theme={themesById[profile.id]}
              index={index}
              onSelect={handleSelectProfile}
            />
          ))}
        </section>

        <footer className="gallery-footer">
          <p>
            Click any portrait card to inspect full profile details and live photograph-driven
            theming.
          </p>
        </footer>
      </div>
    </main>
  );
}
