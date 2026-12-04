import React, { useEffect, useState, useRef } from 'react';
import './SplashScreen.css';

/* Timeline (ms). Keep TOTAL in sync with --splash-total in SplashScreen.css */
const TOTAL_SEQUENCE_MS = 3500;
const REDUCED_MOTION_MS = 580;
const IMAGE_READY_TIMEOUT_MS = 1500;

const REVEAL_START = 150; // logo starts appearing
const REVEAL_END = 950; // logo fully visible
const ZOOM_START = 1900; // camera starts moving into the monogram
const ZOOM_END = 3300; // strokes have left the screen

/* Zoom target: the open space inside the H of the monogram, as a fraction of the
   logo image. At this point the camera passes *through* the letterforms, so the
   gold strokes sweep past the screen edges and only the ivory page remains. */
const ZOOM_FX = 0.65;
const ZOOM_FY = 0.5;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Builds the logo timeline once, from real layout measurements. */
function buildLogoFrames(stageEl) {
  const r = stageEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const ox = r.left + r.width * ZOOM_FX;
  const oy = r.top + r.height * ZOOM_FY;
  const dx = vw / 2 - ox;
  const dy = vh / 2 - oy;

  // Final scale: the clear opening inside the H (~9.8% of logo width and
  // ~6.5% of logo height, each side) must cover the whole viewport.
  const endScale =
    1.15 *
    Math.max((vw / 2) / (0.098 * r.width), (vh / 2) / (0.065 * r.height));
  const logEnd = Math.log(endScale);

  const frames = [];
  const step = 25;
  for (let t = 0; t <= TOTAL_SEQUENCE_MS; t += step) {
    const reveal = easeOut(clamp01((t - REVEAL_START) / (REVEAL_END - REVEAL_START)));
    const e = easeInOut(clamp01((t - ZOOM_START) / (ZOOM_END - ZOOM_START)));
    const fade = 1 - clamp01((t - (ZOOM_END - 300)) / 300);

    const scale = (0.94 + 0.06 * reveal) * Math.exp(logEnd * e);
    const ty = 6 * (1 - reveal) + dy * e;

    frames.push({
      offset: t / TOTAL_SEQUENCE_MS,
      opacity: reveal * fade,
      transform: `translate3d(${dx * e}px, ${ty}px, 0) scale(${scale})`,
    });
  }
  return frames;
}

/**
 * Full-screen ivory splash screen matching the Fragrance Hub visual identity.
 * Reveal -> wordmark -> hold -> camera travels through the FH monogram into the
 * homepage. Transform/opacity only, no re-renders mid-flight, no glow, shadow
 * or shine effects on the logo.
 */
export function SplashScreen({ onComplete }) {
  const [isLogoReady, setIsLogoReady] = useState(false);
  const imgRef = useRef(null);
  const stageRef = useRef(null);

  // Start immediately if preloaded logo is already decoded
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setIsLogoReady(true);
      return undefined;
    }
    const fallbackTimer = window.setTimeout(() => setIsLogoReady(true), IMAGE_READY_TIMEOUT_MS);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  // Lock body scroll during splash; restore on unmount
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Logo timeline (Web Animations API: runs on the compositor, one call, no re-renders)
  useEffect(() => {
    if (!isLogoReady || !stageRef.current) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !stageRef.current.animate) return undefined;

    const anim = stageRef.current.animate(buildLogoFrames(stageRef.current), {
      duration: TOTAL_SEQUENCE_MS,
      easing: 'linear',
      fill: 'forwards',
    });
    return () => anim.cancel();
  }, [isLogoReady]);

  // Unmount cleanly once the sequence finishes
  useEffect(() => {
    if (!isLogoReady) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doneTimer = window.setTimeout(
      () => onComplete?.(),
      reduced ? REDUCED_MOTION_MS : TOTAL_SEQUENCE_MS
    );
    return () => window.clearTimeout(doneTimer);
  }, [isLogoReady, onComplete]);

  return (
    <div
      role="status"
      aria-label="Welcome to Fragrance Hub"
      className={`splash-backdrop fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none overflow-hidden pointer-events-none ${
        isLogoReady ? 'splash-backdrop--active' : ''
      }`}
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* FH monogram: exact logo, flat, no glow */}
        <div ref={stageRef} className="splash-logo-stage">
          <picture>
            <source srcSet="/images/logo.webp" type="image/webp" />
            <img
              ref={imgRef}
              src="/images/logo.png"
              alt="Fragrance Hub"
              width={448}
              height={512}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              onLoad={() => setIsLogoReady(true)}
              onError={() => setIsLogoReady(true)}
              className="block h-36 sm:h-44 lg:h-52 w-auto object-contain"
            />
          </picture>
        </div>

        {/* Centered luxury serif brand name */}
        <div
          className={`splash-wordmark-stage mt-6 sm:mt-7 flex flex-col items-center text-center ${
            isLogoReady ? 'splash-wordmark-stage--active' : ''
          }`}
        >
          <div aria-hidden="true" className="splash-divider w-12 h-px bg-gold/60 mb-3.5" />
          <span className="font-serif text-lg sm:text-2xl lg:text-[28px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.36em] text-charcoal leading-none pl-[0.3em] sm:pl-[0.36em]">
            Fragrance Hub
          </span>
        </div>
      </div>
    </div>
  );
}
