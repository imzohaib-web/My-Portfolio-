"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/data/projects";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FeaturedProjectsShowcaseProps = {
  projects: Project[];
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f432] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0c]";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const VISUAL_BACKGROUNDS: Record<string, string> = {
  "careerpilot-ai": "#f5f8ef",
  "fbise-adaptive-learning-platform":
    "linear-gradient(180deg, #132b3d 0%, #0f1220 100%)",
  "ai-job-hunting-agents": "#0f1115",
};

function ProjectVisual({
  project,
  priority = false,
  fillHeight = false,
}: {
  project: Project;
  priority?: boolean;
  fillHeight?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const src = project.featuredImage || project.cover;
  const alt = project.featuredAlt || project.coverAlt || `${project.title} screenshot`;
  const frameBackground = VISUAL_BACKGROUNDS[project.slug] ?? "#0b0b0c";

  return (
    <div
      style={{ background: frameBackground }}
      className={cn(
        "w-full overflow-hidden rounded-xl border border-white/[0.08]",
        fillHeight ? "flex-1 min-h-0" : "relative aspect-[2.66/1]"
      )}
    >
      <div className="relative h-full w-full overflow-hidden">
        {!imgError ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1280px) 1200px, (min-width: 1024px) 92vw, 100vw"
            className="object-contain object-center"
            priority={priority}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0b0b0c]">
            <span className="font-serif text-3xl text-[#8f8f94]/40">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectHeader({
  project,
  isInteractive = true,
}: {
  project: Project;
  isInteractive?: boolean;
}) {
  const liveUrl =
    project.slug === "careerpilot-ai"
      ? project.links?.live || project.links?.demo
      : undefined;
  const tabIndex = isInteractive ? 0 : -1;

  return (
    <div className="relative z-10 shrink-0 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
      {/* Top Left: Title, Badges, Status, Short Description, Tech Tags */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-white sm:text-[1.75rem] xl:text-[2rem] xl:leading-tight">
            {project.title}
          </h3>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8f8f94]">
            {project.badge || project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#131315] px-2.5 py-0.5 text-xs text-[#ededed]">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                project.status === "In progress" ? "bg-[#f59e0b]" : "bg-[#c6f432]"
              )}
              aria-hidden="true"
            />
            <span>{project.status}</span>
          </span>
        </div>

        <p className="mt-2 max-w-[74ch] text-sm leading-relaxed text-[#b0b4aa] line-clamp-2">
          {project.summary}
        </p>

        <ul
          className="mt-2.5 flex flex-wrap gap-1.5"
          role="list"
          aria-label="Technology stack"
        >
          {project.tech.slice(0, 7).map((tag) => (
            <li key={tag}>
              <span className="inline-flex h-6 items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-[#ededed] select-none">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Top Right on Desktop / Below Tags on Mobile: Action Buttons */}
      <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:pt-0.5">
        <Link
          href={`/projects/${project.slug}`}
          tabIndex={tabIndex}
          className={cn(
            "group/cta inline-flex h-9 items-center gap-2 rounded-lg bg-[#c6f432] px-4 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#b5e028] whitespace-nowrap",
            focusRing
          )}
        >
          <span>View Case Study</span>
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover/cta:translate-x-0.5"
          />
        </Link>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tabIndex}
            aria-label={`Open ${project.title} live demo`}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.02] px-3.5 text-sm font-medium text-[#ededed] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap",
              focusRing
            )}
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}

        {project.links?.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={tabIndex}
            aria-label={`View ${project.title} on GitHub`}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.02] px-3.5 text-sm font-medium text-[#ededed] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap",
              focusRing
            )}
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
}

export function FeaturedProjectsShowcase({ projects }: FeaturedProjectsShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (shouldReduceMotion || projects.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const container = pinSectionRef.current;
        const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
        const overlays = overlayRefs.current.filter(
          (el): el is HTMLDivElement => el !== null
        );
        if (!container || cards.length < 2) return;

        // First card visible at start; subsequent cards staged offscreen below
        cards.forEach((card, idx) => {
          gsap.set(card, {
            yPercent: idx === 0 ? 0 : 100,
            y: 0,
            scale: 1,
            transformOrigin: "top center",
          });
        });

        overlays.forEach((overlay) => {
          gsap.set(overlay, { opacity: 0 });
        });

        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 0 });
        }

        const transitions = cards.length - 1;
        const snapPoints = cards.map((_, idx) => idx / transitions);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: container,
            pin: true,
            pinSpacing: true,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * transitions)}`,
            scrub: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: snapPoints,
              duration: { min: 0.15, max: 0.35 },
              delay: 0.1,
              inertia: false,
              ease: "power1.out",
            },
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
              const nextIndex = Math.min(
                cards.length - 1,
                Math.round(self.progress * transitions)
              );
              setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
            },
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;

        // Build one continuous linear timeline across all card-stack transitions
        for (let i = 0; i < transitions; i++) {
          const stepStart = i;
          // Incoming card slides up from below to cover the current card
          tl.fromTo(
            cards[i + 1],
            { yPercent: 100 },
            { yPercent: 0, duration: 1, ease: "none" },
            stepStart
          );

          // Outgoing card scales down, shifts slightly up so top edge stays visible, and dims via overlay
          tl.to(
            cards[i],
            { scale: 0.94, y: -12, duration: 1, ease: "none" },
            stepStart
          );

          if (overlays[i]) {
            tl.to(
              overlays[i],
              { opacity: 0.55, duration: 1, ease: "none" },
              stepStart
            );
          }

          // Any earlier covered card subtly recedes a step further
          if (i > 0) {
            tl.to(
              cards[i - 1],
              { scale: 0.9, y: -18, duration: 1, ease: "none" },
              stepStart
            );
            if (overlays[i - 1]) {
              tl.to(
                overlays[i - 1],
                { opacity: 0.75, duration: 1, ease: "none" },
                stepStart
              );
            }
          }
        }
      });

      return () => {
        scrollTriggerRef.current = null;
        mm.revert();
      };
    },
    { scope: pinSectionRef, dependencies: [projects.length, shouldReduceMotion] }
  );

  const scrollToProject = useCallback(
    (index: number) => {
      const st = scrollTriggerRef.current;
      if (!st || projects.length <= 1) return;
      const targetProgress = index / (projects.length - 1);
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [projects.length]
  );

  if (projects.length === 0) return null;

  return (
    <>
      {/* Desktop Pinned GSAP ScrollTrigger Card Stack */}
      {!shouldReduceMotion && (
        <div
          ref={pinSectionRef}
          className="hidden lg:flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0b0b0c] pt-6 pb-6"
        >
          <Container className="relative z-10 flex h-full min-h-0 flex-col">
            {/* Fixed Header with Counter & Progress */}
            <div className="shrink-0 flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8f8f94]">
                  {"// 01 · PROJECTS"}
                </p>
                <h2
                  id="projects-heading"
                  className="mt-1.5 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-tight tracking-tight text-white"
                >
                  Featured Projects
                </h2>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-4">
                  <div
                    className="flex items-center gap-1.5"
                    role="tablist"
                    aria-label="Featured projects"
                  >
                    {projects.map((project, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={project.slug}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Jump to project ${idx + 1}: ${project.title}`}
                          onClick={() => scrollToProject(idx)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer",
                            focusRing,
                            isActive
                              ? "border-[#c6f432]/50 bg-[#c6f432]/10 text-[#c6f432]"
                              : "border-white/[0.08] bg-white/[0.02] text-[#8f8f94] hover:border-white/20 hover:text-white"
                          )}
                        >
                          <span>{String(idx + 1).padStart(2, "0")}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="font-mono text-xs tracking-wider">
                    <span className="text-[#c6f432]">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#8f8f94]">
                      /{String(projects.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Scrubbed Progress Bar */}
                <div
                  className="h-[2px] w-44 overflow-hidden rounded-full bg-white/[0.08]"
                  aria-hidden="true"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-[#c6f432]"
                  />
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="my-3 shrink-0 h-px w-full bg-white/[0.08]" />

            {/* Card Stack Stage */}
            <div className="relative flex-1 min-h-0 overflow-hidden">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.slug}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    style={{ zIndex: idx + 1 }}
                    className={cn(
                      "group/card absolute inset-x-0 top-5 bottom-0 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#101012] p-4 xl:p-5 will-change-transform",
                      isActive ? "pointer-events-auto" : "pointer-events-none"
                    )}
                  >
                    {/* Dimming overlay for covered cards (opacity only) */}
                    <div
                      ref={(el) => {
                        overlayRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-[#0b0b0c] opacity-0"
                    />

                    <ProjectHeader project={project} isInteractive={isActive} />
                    <ProjectVisual
                      project={project}
                      priority={idx === 0}
                      fillHeight
                    />
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      )}

      {/* Mobile / Tablet Vertical Stack (and Desktop fallback for prefers-reduced-motion) */}
      <div className={cn(shouldReduceMotion ? "block py-16 md:py-24" : "lg:hidden py-16 md:py-20")}>
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8f8f94]">
              {"// 01 · PROJECTS"}
            </p>
            <h2
              id={shouldReduceMotion ? "projects-heading" : undefined}
              className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-tight tracking-tight text-white"
            >
              Featured Projects
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-[#8f8f94]">
              AI products, agents and full-stack apps, from prototype to production.
            </p>
          </div>

          <div aria-hidden="true" className="my-8 h-px w-full bg-white/[0.08]" />

          <div className="space-y-12">
            {projects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group/card flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#101012] p-4 sm:p-5"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#8f8f94]">
                  <span className="text-[#c6f432]">
                    {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.year || "2026"}</span>
                </div>
                <ProjectHeader project={project} isInteractive />
                <ProjectVisual
                  project={project}
                  priority={idx === 0}
                />
              </motion.article>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
