import { useState } from 'react';
import { createSvgFallbackPortrait } from '../utils/colorExtractor';

interface PortraitImageProps {
  src: string;
  alt: string;
  name: string;
  fallbackPrimary: string;
  fallbackSecondary: string;
  className?: string;
  priority?: boolean;
}

export function PortraitImage({
  src,
  alt,
  name,
  fallbackPrimary,
  fallbackSecondary,
  className = '',
  priority = false,
}: PortraitImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const fallbackSrc = createSvgFallbackPortrait(name, fallbackPrimary, fallbackSecondary);
  const activeSrc = failed ? fallbackSrc : src;

  return (
    <div className={`portrait-frame ${loaded ? 'is-loaded' : 'is-loading'} ${className}`}>
      {!loaded && <div className="portrait-skeleton" aria-hidden="true" />}
      <img
        src={activeSrc}
        alt={alt}
        crossOrigin={failed ? undefined : 'anonymous'}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) {
            setFailed(true);
            setLoaded(true);
          }
        }}
      />
    </div>
  );
}
