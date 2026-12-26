"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HeroTerminal } from "./HeroTerminal";
import { Button } from "@/components/ui/Button";
import { HERO_COPY, HERO_SOCIAL_LINKS, HERO_TECH_STRIP } from "@/data/hero";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function SocialIcon({ id }: { id: (typeof HERO_SOCIAL_LINKS)[number]["id"] }) {
  if (id === "github") {
    return (
      <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  return (
    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="M2.5 6.5L12 13.5L21.5 6.5" />
    </svg>
  );
}

function TechIcon({ id }: { id: (typeof HERO_TECH_STRIP)[number]["id"] }) {
  switch (id) {
    case "react":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 12 12)" />
        </svg>
      );
    case "javascript":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#F7DF1E" />
          <path d="M10.4 17.6c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.4 0 .7-.2.7-.9v-4.8h1.4v4.8zm6.4.2c0 1.3-.9 2-2.4 2-1.3 0-2.1-.6-2.5-1.5l1.2-.7c.3.6.7.9 1.3.9.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.9-1.9 2.2-1.9 1 0 1.7.4 2.1 1.2l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.2-.7.6 0 .4.3.6 1 .9l.4.2c1.3.5 1.8 1.1 1.8 2.1z" fill="#070906" />
        </svg>
      );
    case "nodejs":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" stroke="#83CD29" strokeWidth="1.6" fill="#83CD29" fillOpacity="0.14" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#83CD29">JS</text>
        </svg>
      );
    case "python":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.6H6.7S4 6.4 4 9.9c0 3.5 2.4 3.4 2.4 3.4h1.4v-1.7s-.1-2.4 2.4-2.4h3.9s2.2 0 2.2-2.1V4.9S16.7 3 11.9 3zm-1.8 1.3a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#4B8BBE" />
          <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.6h5.3s2.7.3 2.7-3.2c0-3.5-2.4-3.4-2.4-3.4h-1.4v1.7s.1 2.4-2.4 2.4H9.9s-2.2 0-2.2 2.1v2.2S7.3 21 12.1 21zm1.8-1.3a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#FFD43B" />
        </svg>
      );
    case "fastapi":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#05998B" />
          <path d="M13 5.8L7.5 13h4.1l-.6 5.2L16.5 11h-4.1l.6-5.2z" fill="#FFFFFF" />
        </svg>
      );
    case "mongodb":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5s4.8 4.4 4.8 10.1c0 4.1-2.5 6.8-4.3 7.9l-.5 1.5-.5-1.5c-1.8-1.1-4.3-3.8-4.3-7.9C7.2 6.9 12 2.5 12 2.5z" fill="#47A248" />
          <path d="M12 5.2v15.2" stroke="#1b3a1c" strokeWidth="1" />
        </svg>
      );
    case "llm-apis":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="#9be030" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
        </svg>
      );
  }
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const itemAnim = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[var(--hero-bg)] text-[var(--hero-text)] font-[family-name:var(--font-hero-sans)]"
    >
      {/* Subtle olive-green atmospheric light arcs matching reference */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Top-left soft olive glow + arc */}
        <div
          className="absolute -top-24 -left-24 h-[540px] w-[540px] rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(132, 184, 46, 0.24), rgba(74, 112, 26, 0.09) 46%, transparent 72%)",
          }}
        />
        <div
          className="absolute -top-52 -left-32 h-[500px] w-[500px] rounded-full border border-[#9be030]/[0.09]"
        />

        {/* Right edge soft olive glow + arc */}
        <div
          className="absolute top-[10%] -right-36 h-[660px] w-[540px] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle at 65% 45%, rgba(126, 178, 42, 0.22), rgba(58, 92, 22, 0.08) 48%, transparent 74%)",
          }}
        />
        <div
          className="absolute top-[6%] -right-60 h-[760px] w-[560px] rounded-full border border-[#9be030]/[0.08]"
        />

        {/* Bottom-right soft olive glow */}
        <div
          className="absolute -bottom-32 -right-20 h-[480px] w-[580px] rounded-full opacity-65"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, rgba(132, 184, 46, 0.24), rgba(68, 104, 24, 0.09) 48%, transparent 72%)",
          }}
        />
      </div>

      {/* Main 2-column hero — mobile flows cleanly without extra space, desktop >= 1024px unchanged */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1326px] flex-1 items-center px-5 md:px-6 pb-8 md:pb-10 lg:min-h-[100svh] lg:px-10 lg:pt-[clamp(5.25rem,12.5svh,8.5rem)] lg:pb-[clamp(1.25rem,3svh,2.5rem)] xl:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-5 md:gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_573px] xl:gap-[116px]">
          {/* Left column */}
          <div className="flex flex-col justify-start pt-[clamp(92px,14svh,100px)] pb-0 md:justify-center md:pt-[clamp(5.25rem,13svh,7.5rem)] lg:py-0 min-w-0 items-start text-left">
            <motion.span
              {...itemAnim(0)}
              className="text-[clamp(12px,3.5vw,14px)] md:text-[13px] font-bold tracking-[0.14em] uppercase text-[var(--hero-accent)] whitespace-nowrap"
            >
              {HERO_COPY.eyebrow}
            </motion.span>

            <motion.p
              {...itemAnim(0.07)}
              className="mt-[clamp(10px,2.2svh,18px)] md:mt-[clamp(0.35rem,0.9svh,0.75rem)] text-[clamp(20px,6.1vw,24px)] md:text-[clamp(1.25rem,min(5.4vw,3.3svh),1.875rem)] lg:text-[clamp(1.25rem,min(2vw,3.3svh),1.875rem)] font-semibold leading-tight tracking-[-0.015em] text-white"
            >
              {HERO_COPY.greeting}
            </motion.p>

            <motion.h1
              {...itemAnim(0.14)}
              className="mt-[clamp(8px,1.8svh,14px)] md:mt-[clamp(0.4rem,1svh,1rem)] font-[family-name:var(--font-hero-headline)] font-normal text-[clamp(2.05rem,min(9.5vw,6.8svh),2.75rem)] md:text-[clamp(2.2rem,min(9.2vw,6.2svh),3.1rem)] lg:text-[clamp(2.5rem,min(5.2vw,8.6svh),5.25rem)] leading-[1.03] md:leading-[0.98] tracking-[-0.025em] text-[var(--hero-text)]"
            >
              {HERO_COPY.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              {...itemAnim(0.21)}
              className="mt-[clamp(12px,2.4svh,20px)] md:mt-[clamp(0.65rem,1.8svh,1.75rem)] max-w-[630px] text-[clamp(15px,4.2vw,17px)] md:text-[clamp(0.9375rem,min(4.1vw,2.4svh),1.25rem)] lg:text-[clamp(1rem,min(1.5vw,2.6svh),1.5rem)] leading-[1.55] md:leading-[1.42] lg:leading-[1.45] text-[var(--hero-text-muted)]"
            >
              {HERO_COPY.bio}
            </motion.p>

            <motion.div
              {...itemAnim(0.28)}
              className="mt-[clamp(16px,2.8svh,24px)] md:mt-[clamp(0.85rem,2.2svh,2.25rem)] flex w-full flex-col items-stretch gap-[10px] md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-[clamp(0.75rem,1.2vw,1rem)]"
            >
              <Button href={HERO_COPY.primaryCta.href} variant="heroPrimary">
                <span>{HERO_COPY.primaryCta.label}</span>
                <ArrowDown size={18} strokeWidth={2} aria-hidden="true" />
              </Button>

              <Button
                href={HERO_COPY.secondaryCta.href}
                download={HERO_COPY.secondaryCta.download}
                variant="heroOutline"
              >
                <span>{HERO_COPY.secondaryCta.label}</span>
                <ArrowDown size={18} strokeWidth={2} aria-hidden="true" />
              </Button>
            </motion.div>

            <motion.div
              {...itemAnim(0.35)}
              data-testid="hero-social-links"
              className="mt-[clamp(12px,2.2svh,20px)] md:mt-[clamp(0.65rem,1.8svh,1.75rem)] flex flex-nowrap items-center gap-[clamp(20px,6.5vw,32px)] md:gap-8"
            >
              {HERO_SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.isExternal ? "_blank" : undefined}
                  rel={link.isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-[15px] font-medium leading-none text-[var(--hero-text-muted)] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)] rounded-sm"
                >
                  <SocialIcon id={link.id} />
                  <span>{link.name}</span>
                  {link.showArrow && (
                    <span className="text-[13px] opacity-80" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Profile Terminal Card */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.22, ease: EASE_OUT },
                })}
            className="w-full min-w-0 flex justify-start lg:justify-end"
          >
            <HeroTerminal />
          </motion.div>
        </div>
      </div>

      {/* Bottom Tech Strip — infinite horizontal marquee on mobile, evenly spaced on >= 768px */}
      <motion.div
        {...(shouldReduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.45, delay: 0.42, ease: EASE_OUT },
            })}
        className="relative z-10 w-full border-t border-[var(--hero-border)] bg-black/25 backdrop-blur-sm"
      >
        {/* Mobile infinite horizontal marquee */}
        <div className="md:hidden w-full overflow-hidden py-5">
          <div className="flex w-max animate-hero-marquee hover:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {HERO_TECH_STRIP.map((tech) => (
                  <div
                    key={`${dup}-${tech.id}`}
                    className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--hero-text-muted)] whitespace-nowrap select-none"
                  >
                    <TechIcon id={tech.id} />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tablet / Desktop evenly spaced strip */}
        <div className="hidden md:flex mx-auto w-full max-w-[1326px] flex-wrap items-center justify-center gap-x-8 gap-y-4 px-6 py-7 lg:justify-between lg:px-10 xl:px-0">
          {HERO_TECH_STRIP.map((tech) => (
            <div
              key={tech.id}
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--hero-text-muted)] transition-colors duration-150 hover:text-white select-none"
            >
              <TechIcon id={tech.id} />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
