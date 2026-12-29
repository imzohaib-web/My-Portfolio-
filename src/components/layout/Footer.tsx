"use client";

import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="relative py-12 mt-20 border-t border-white/[0.08] bg-[#0b0b0c]">
      <Container className="flex flex-col items-center justify-between md:flex-row gap-4">
        <div className="text-center md:text-left">
          <span className="text-lg font-medium text-white">
            Zohaib <span className="text-[#c6f432]">Umer</span>
          </span>
          <p className="text-sm text-[#8f8f94] mt-1">Building intelligent AI-powered systems.</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-xs text-[#8f8f94] md:flex-row md:gap-5 md:text-right">
          <a
            href="#contact"
            className="text-sm text-[#ededed] transition-colors hover:text-[#c6f432] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6f432] rounded-sm"
          >
            Contact
          </a>
          <span>© {new Date().getFullYear()} Zohaib Umer. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}
