'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

// ─── FLOWSECTION ─────────────────────────────────────────────────────────────
// position is 'relative' (not 'sticky') because GSAP's pin:true is what
// holds each section in place while the next one rotates in above it.

export interface FlowSectionProps {
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  'aria-label'?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  innerClassName,
  style = {},
  children,
  'aria-label': ariaLabel,
}) => (
  <section
    data-flow-section
    aria-label={ariaLabel}
    className={cx('relative min-h-screen w-full overflow-hidden', className)}
  >
    <div
      data-flow-inner
      className={cx(
        'flow-art-container relative flex min-h-screen w-full flex-col justify-between gap-4 sm:gap-6 px-4 sm:px-[4vw] pt-6 sm:pt-[clamp(2rem,8vw,4vw)] pb-4 sm:pb-[4vw]',
        innerClassName
      )}
      style={{ transformOrigin: 'bottom left', ...style }}
    >
      {children}
    </div>
  </section>
);

// ─── FLOWART ──────────────────────────────────────────────────────────────────
export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect and react to reduced-motion preference changes.
  // Stored in state so useGSAP re-runs its cleanup+setup when the preference
  // changes — preventing stale ScrollTriggers from running.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;

      const sections = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>('[data-flow-section]')
      );
      if (sections.length === 0) return;

      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        // ── 1. Z-index stacking ───────────────────────────────────────────────
        // Higher z-index means the incoming section visually overlaps the
        // pinned departing section during the transition.
        gsap.set(section, { zIndex: i + 100 });

        const inner = section.querySelector<HTMLElement>('.flow-art-container');
        if (!inner) return;

        // ── 2. Entering rotation (every section except the first) ─────────────
        // Initialize at 30° from bottom-left, then unwind to 0° as the section
        // scrolls from the very bottom of the viewport up to 25% from the top.
        // force3D and backfaceVisibility promote each element to its own GPU
        // compositing layer, preventing CPU-driven repaints during the scrub.
        if (i > 0) {
          gsap.set(inner, {
            rotation: 15,
            transformOrigin: 'bottom left',
            force3D: true,
            backfaceVisibility: 'hidden',
          });

          const tween = gsap.to(inner, {
            rotation: 0,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',   // animation begins when section top hits viewport bottom
              end: 'top 25%',        // animation ends when section top is 25% from top
              scrub: true,           // locks animation progress directly to scroll position
            },
          });

          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }

        // ── 3. Pin departing section while next section enters ────────────────
        // All sections except the final one are pinned in place so they remain
        // visible while the next section rotates in from below.
        // pinSpacing:false means no extra whitespace is injected; the incoming
        // section's natural scroll height drives the progress.
        if (i < sections.length - 1) {
          gsap.set(section, {
            force3D: true,
            backfaceVisibility: 'hidden',
          });

          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              pin: true,
              pinSpacing: false,
            })
          );
        }
      });

      // Recalculate all trigger positions after the initial layout is settled.
      // Important: the LeetCode API fetch may alter section heights after
      // first paint, so a refresh here ensures trigger boundaries stay correct.
      ScrollTrigger.refresh();

      // Explicit cleanup: kill all ScrollTrigger instances collected above.
      // useGSAP also kills its own tweens on unmount/dep-change, but
      // ScrollTrigger instances attached to tweens must be killed separately.
      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [childCount(children), reducedMotion] }
  );

  return (
    <main
      ref={containerRef}
      aria-label={ariaLabel}
      className={cx('w-full overflow-x-hidden', className)}
    >
      {children}
    </main>
  );
};

export default FlowArt;
