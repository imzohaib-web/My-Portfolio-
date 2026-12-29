"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { HERO_COPY, HERO_NAV_LINKS } from "@/data/hero";

const sectionIds = ["hero", "projects", "experience", "skills", "certifications", "milestones", "contact"];

export function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [inProjectsMiddle, setInProjectsMiddle] = useState(false);
  const [nearTop, setNearTop] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  const isProjectsPage = pathname === "/projects" || pathname?.startsWith("/projects");

  const resolveHref = (href: string) => {
    if (isHomePage) return href;
    return `/${href}`;
  };

  useEffect(() => {
    if (!isHomePage) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const projectsEl = document.getElementById("projects");
    if (!projectsEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInProjectsMiddle(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setNearTop(false);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    observer.observe(projectsEl);
    return () => observer.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    if (!isDesktop || !inProjectsMiddle) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 80) {
        setNearTop(true);
      } else if (e.clientY > 120) {
        setNearTop(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isDesktop, inProjectsMiddle]);

  const shouldHideNavbar =
    isHomePage && isDesktop && inProjectsMiddle && !nearTop && !hasFocusWithin && !isOpen;

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = setTimeout(() => {
        firstLinkRef.current?.focus({ preventScroll: true });
      }, 50);
      return () => clearTimeout(timer);
    } else if (wasOpenRef.current) {
      menuButtonRef.current?.focus({ preventScroll: true });
      wasOpenRef.current = false;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeMenu]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getIsActive = (name: string, href: string) => {
    if (isProjectsPage) return name === "Projects";
    if (!isHomePage) return false;
    const targetId = href.replace("#", "");
    if (activeSection === "hero" || activeSection === "") {
      return targetId === "hero";
    }
    return activeSection === targetId;
  };

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
        animate={
          shouldHideNavbar
            ? { opacity: 0, y: -96 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.25,
          ease: "easeOut",
        }}
        onFocusCapture={() => setHasFocusWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setHasFocusWithin(false);
          }
        }}
        className="pointer-events-none fixed top-[12px] md:top-[16px] left-0 right-0 z-[60] flex justify-center px-4 font-[family-name:var(--font-hero-sans)]"
      >
        <div
          className={cn(
            "flex h-[64px] w-full max-w-[760px] items-center justify-between rounded-full border border-[var(--hero-border)] bg-[var(--hero-nav-bg)] px-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]",
            shouldHideNavbar ? "pointer-events-none" : "pointer-events-auto"
          )}
        >
          <Link
            href="/"
            onClick={(e) => {
              closeMenu();
              if (isHomePage) {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: shouldReduceMotion ? "auto" : "smooth",
                });
              }
            }}
            aria-label="Zohaib Umer, home"
            className="flex h-[44px] w-[44px] md:h-[46px] md:w-[46px] shrink-0 items-center justify-center rounded-full border border-[var(--hero-border)] bg-white/[0.05] text-[14px] md:text-[15px] font-medium tracking-tight text-[var(--hero-text)] transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)]"
          >
            {HERO_COPY.initials}
          </Link>

          <a
            href={resolveHref("#contact")}
            className="md:hidden inline-flex h-[44px] items-center gap-2 rounded-full bg-[#f4f5f0] px-4 text-[14px] font-medium text-[#070906] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)] select-none whitespace-nowrap"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#64c822] shrink-0"
              aria-hidden="true"
            />
            <span>{HERO_COPY.availability}</span>
          </a>

          <nav
            className="hidden md:flex items-center justify-center gap-8 lg:gap-9"
            aria-label="Main navigation"
          >
            {HERO_NAV_LINKS.map((link) => {
              const isActive = getIsActive(link.name, link.href);
              return (
                <a
                  key={link.name}
                  href={resolveHref(link.href)}
                  className={cn(
                    "relative py-1 text-[15px] font-medium transition-colors duration-150 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)]",
                    isActive
                      ? "text-white"
                      : "text-[var(--hero-text-muted)] hover:text-white"
                  )}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--hero-accent)] transition-opacity duration-150",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={resolveHref("#contact")}
              className="hidden md:inline-flex h-[46px] items-center gap-2 rounded-full bg-[#f4f5f0] px-5 text-[15px] font-medium text-[#070906] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070906] select-none"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#64c822] shrink-0"
                aria-hidden="true"
              />
              <span>{HERO_COPY.availability}</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="md:hidden flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--hero-border)] bg-white/[0.05] text-[var(--hero-text)] transition-colors hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)]"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 md:hidden touch-none font-[family-name:var(--font-hero-sans)]"
            onClick={closeMenu}
            aria-hidden={!isOpen}
          >
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              tabIndex={-1}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="absolute top-0 right-0 flex h-[100dvh] max-h-[100dvh] w-full max-w-[320px] flex-col justify-between overflow-y-auto border-l border-[var(--hero-border)] bg-[#0c0f0a] pt-28 pb-6 px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col gap-2">
                {HERO_NAV_LINKS.map((link, idx) => {
                  const isActive = getIsActive(link.name, link.href);
                  return (
                    <a
                      key={link.name}
                      ref={idx === 0 ? firstLinkRef : undefined}
                      href={resolveHref(link.href)}
                      onClick={closeMenu}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between px-4 py-2.5 rounded-xl text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--hero-accent)]",
                        isActive
                          ? "bg-white/[0.08] text-white border border-[var(--hero-border)]"
                          : "text-[var(--hero-text-muted)] hover:text-white hover:bg-white/[0.04]"
                      )}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--hero-accent)]" />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="border-t border-[var(--hero-border)] pt-6 space-y-3">
                <a
                  href={resolveHref("#contact")}
                  onClick={closeMenu}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#f4f5f0] px-5 text-sm font-medium text-[#070906]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#64c822]" aria-hidden="true" />
                  <span>{HERO_COPY.availability}</span>
                </a>

                <a
                  href={HERO_COPY.secondaryCta.href}
                  download={HERO_COPY.secondaryCta.download}
                  type="application/pdf"
                  rel="noopener"
                  onClick={closeMenu}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--hero-border)] px-5 text-sm font-medium text-[var(--hero-text)] hover:bg-white/[0.05]"
                >
                  <span>{HERO_COPY.secondaryCta.label}</span>
                  <Download size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
