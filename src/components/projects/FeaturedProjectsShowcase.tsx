"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/projects";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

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

function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const src = project.featuredImage || project.cover;
  const alt = project.featuredAlt || project.coverAlt || `${project.title} screenshot`;

  return (
    <div className="mx-auto w-full max-w-[calc(42vh*2.66)] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131315] p-1.5 sm:p-2">
      <div className="relative aspect-[2.66/1] w-full overflow-hidden rounded-xl bg-[#0b0b0c]">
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

function ProjectDetails({
  project,
  isInteractive = true,
}: {
  project: Project;
  isInteractive?: boolean;
}) {
  const liveUrl = project.links?.live || project.links?.demo;
  const tabIndex = isInteractive ? 0 : -1;

  return (
    <div className="mt-5 flex flex-col gap-3.5">
      {/* Title, Category & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-white sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
            {project.title}
          </h3>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8f8f94]">
            {project.badge || project.category}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#131315] px-3 py-1 text-xs text-[#ededed]">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              project.status === "In progress" ? "bg-[#f59e0b]" : "bg-[#c6f432]"
            )}
            aria-hidden="true"
          />
          <span>{project.status}</span>
        </div>
      </div>

      {/* Concise Description */}
      <p className="max-w-[78ch] text-sm leading-relaxed text-[#b0b4aa] sm:text-base line-clamp-2">
        {project.summary}
      </p>

      {/* Tech Stack Badges */}
      <ul className="flex flex-wrap gap-1.5" role="list" aria-label="Technology stack">
        {project.tech.slice(0, 7).map((tag) => (
          <li key={tag}>
            <span className="inline-flex h-6 items-center rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-[#ededed] select-none">
              {tag}
            </span>
          </li>
        ))}
      </ul>

      {/* Action Buttons: Case Study, Live Demo, GitHub */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href={`/projects/${project.slug}`}
          tabIndex={tabIndex}
          className={cn(
            "group/cta inline-flex h-9 items-center gap-2 rounded-lg bg-[#c6f432] px-4 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#b5e028]",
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
              "inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.02] px-3.5 text-sm font-medium text-[#ededed] transition-colors hover:border-white/25 hover:text-white",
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
              "inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.02] px-3.5 text-sm font-medium text-[#ededed] transition-colors hover:border-white/25 hover:text-white",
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
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || projects.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const container = pinSectionRef.current;
      const slides = slideRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!container || slides.length < 2) return;

      // Initialize slides: first visible, rest hidden below
      slides.forEach((slide, idx) => {
        gsap.set(slide, {
          opacity: idx === 0 ? 1 : 0,
          y: idx === 0 ? 0 : 28,
        });
      });

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          pin: true,
          pinSpacing: true,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
            const nextIndex =
              self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
            setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // Hold Slide 1
      tl.to({}, { duration: 0.25 });

      // Slide 1 -> Slide 2
      tl.to(slides[0], {
        opacity: 0,
        y: -24,
        duration: 0.35,
        ease: "power2.inOut",
      });
      tl.fromTo(
        slides[1],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
        "<0.12"
      );

      // Hold Slide 2
      tl.to({}, { duration: 0.35 });

      // Slide 2 -> Slide 3
      if (slides[2]) {
        tl.to(slides[1], {
          opacity: 0,
          y: -24,
          duration: 0.35,
          ease: "power2.inOut",
        });
        tl.fromTo(
          slides[2],
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
          "<0.12"
        );
        // Hold Slide 3
        tl.to({}, { duration: 0.25 });
      }
    });

    return () => {
      scrollTriggerRef.current = null;
      mm.revert();
    };
  }, [projects.length, shouldReduceMotion]);

  const scrollToProject = useCallback((index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const progressPoints = [0.05, 0.5, 0.9];
    const targetProgress = progressPoints[index] ?? 0;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  if (projects.length === 0) return null;

  return (
    <>
      {/* Desktop Pinned GSAP ScrollTrigger Showcase */}
      {!shouldReduceMotion && (
        <div
          ref={pinSectionRef}
          className="hidden lg:flex min-h-screen w-full flex-col justify-center bg-[#0b0b0c] pt-20 pb-8"
        >
          <Container className="relative z-10">
            {/* Compact Header with Counter & Progress */}
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8f8f94]">
                  {"// 01 · PROJECTS"}
                </p>
                <h2
                  id="projects-heading"
                  className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-tight tracking-tight text-white"
                >
                  Featured Projects
                </h2>
              </div>

              <div className="flex flex-col items-end gap-2.5">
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

            <div aria-hidden="true" className="my-5 h-px w-full bg-white/[0.08]" />

            {/* Overlapping Grid Stage: Full-Width Visual Top + Details Below */}
            <div className="grid grid-cols-1">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.slug}
                    ref={(el) => {
                      slideRefs.current[idx] = el;
                    }}
                    aria-hidden={!isActive}
                    className={cn(
                      "col-start-1 row-start-1 will-change-transform",
                      isActive ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                    )}
                  >
                    <ProjectVisual project={project} priority={idx === 0} />
                    <ProjectDetails project={project} isInteractive={isActive} />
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
                className="flex flex-col"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-xs text-[#8f8f94]">
                  <span className="text-[#c6f432]">
                    {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.year || "2026"}</span>
                </div>
                <ProjectVisual project={project} priority={idx === 0} />
                <ProjectDetails project={project} isInteractive />
              </motion.article>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
