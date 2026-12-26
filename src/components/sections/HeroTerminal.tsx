"use client";

import { HERO_TERMINAL } from "@/data/hero";

export function HeroTerminal() {
  const { building, experience, recognition, windowTitle } = HERO_TERMINAL;

  return (
    <div
      data-testid="hero-terminal-card"
      className="relative w-full max-w-[573px] rounded-[22px] border border-[var(--hero-border)] bg-[var(--hero-surface)] backdrop-blur-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)] font-[family-name:var(--font-hero-sans)]"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between px-5 sm:px-7 py-[clamp(0.65rem,1.4svh,1.1rem)] border-b border-[var(--hero-border)] bg-white/[0.015]">
        <div className="flex items-center gap-2.5 shrink-0" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#e6c24a]" />
          <span className="h-3 w-3 rounded-full bg-[#59c74c]" />
          <span className="h-3 w-3 rounded-full bg-[#5d6159]" />
        </div>
        <span className="font-[family-name:var(--font-hero-mono)] text-[13px] sm:text-[14px] text-[var(--hero-text-subtle)] tracking-normal truncate select-none">
          {windowTitle}
        </span>
      </div>

      {/* Card body */}
      <div
        className="px-5 sm:px-8 py-[clamp(0.85rem,2.1svh,1.75rem)] text-left"
        role="region"
        aria-label="Developer profile summary"
      >
        {/* $ what_im_building */}
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-hero-mono)] text-[14px] sm:text-[15px]">
            <span className="text-[var(--hero-accent)] select-none">$</span>
            <span className="text-[var(--hero-text-muted)]">{building.command}</span>
          </div>

          <div className="mt-[clamp(0.45rem,1.1svh,1rem)]">
            <h2 className="text-[clamp(1rem,min(1.3vw,2.2svh),1.125rem)] font-semibold leading-snug text-white">
              {building.featured.title}
            </h2>
            <p className="mt-0.5 text-[clamp(0.875rem,min(1.05vw,1.9svh),0.9375rem)] leading-snug text-[var(--hero-text-muted)]">
              {building.featured.description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-5 text-[14px] sm:text-[15px] font-medium">
              <a
                href={building.featured.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--hero-accent)] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)] rounded-sm"
              >
                <span>{building.featured.demoLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={building.featured.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--hero-text)] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)] rounded-sm"
              >
                <span>{building.featured.codeLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="mt-[clamp(1.125rem,2.5svh,2rem)]">
            <h3 className="text-[clamp(1rem,min(1.3vw,2.2svh),1.125rem)] font-semibold leading-snug text-white">
              {building.secondary.title}
            </h3>
            <p className="mt-0.5 text-[clamp(0.875rem,min(1.05vw,1.9svh),0.9375rem)] leading-snug text-[var(--hero-text-muted)]">
              {building.secondary.description}
            </p>
            <p className="mt-0.5 text-[13px] sm:text-[14px] text-[var(--hero-text-subtle)]">
              {building.secondary.status}
            </p>
          </div>
        </div>

        <div className="my-[clamp(0.65rem,1.6svh,1.5rem)] border-t border-[var(--hero-border)]" />

        {/* $ experience */}
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-hero-mono)] text-[14px] sm:text-[15px]">
            <span className="text-[var(--hero-accent)] select-none">$</span>
            <span className="text-[var(--hero-text-muted)]">{experience.command}</span>
          </div>

          <div className="mt-[clamp(0.5rem,1.2svh,1rem)] grid grid-cols-3 gap-3 sm:gap-5">
            {experience.stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <div className="font-[family-name:var(--font-hero-serif)] text-[clamp(1.75rem,min(2.8vw,4.5svh),2.625rem)] font-normal leading-none tracking-[-0.02em] text-[var(--hero-accent)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[13px] sm:text-[14px] leading-snug text-[var(--hero-text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-[clamp(0.55rem,1.4svh,1.15rem)] text-[clamp(0.875rem,min(1.05vw,1.9svh),0.9375rem)] text-[var(--hero-text-muted)]">
            {experience.role}
          </p>
        </div>

        <div className="my-[clamp(0.65rem,1.6svh,1.5rem)] border-t border-[var(--hero-border)]" />

        {/* $ recognition */}
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-hero-mono)] text-[14px] sm:text-[15px]">
            <span className="text-[var(--hero-accent)] select-none">$</span>
            <span className="text-[var(--hero-text-muted)]">{recognition.command}</span>
          </div>
          <p className="mt-[clamp(0.4rem,1svh,0.85rem)] text-[clamp(0.9rem,min(1.1vw,2svh),1rem)] leading-snug text-[var(--hero-text-muted)]">
            <strong className="font-semibold text-white">{recognition.highlight}</strong>
            {recognition.text}
          </p>
        </div>
      </div>
    </div>
  );
}
