"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/Portfolio/Header";
import { Hero } from "@/components/Portfolio/Hero";
import { ProjectsLedger } from "@/components/Portfolio/ProjectsLedger";
import { ThemeToggle } from "@/components/ThemeToggle";
import { projects } from "@/content/projects";
import { useLenis } from "@/lib/motion/useLenis";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import { useTheme } from "@/lib/theme/useTheme";

type ExpandedState = { id: string } | null;

export function Portfolio() {
  const [expanded, setExpanded] = useState<ExpandedState>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { setTheme, theme } = useTheme();

  const lenisRef = useLenis({ enabled: !prefersReducedMotion });

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        "[data-hero-line]",
        { opacity: 0, y: 18, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
        },
      );

      gsap.fromTo("[data-header]", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.35 });

      gsap.fromTo(
        "[data-ledger-head]",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-ledger]",
            start: "top 82%",
          },
        },
      );

      gsap.fromTo(
        "[data-ledger-row]",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: "[data-ledger]",
            start: "top 78%",
          },
        },
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const expandedProject = useMemo(() => {
    if (!expanded) return null;
    return projects.find((p) => p.id === expanded.id) ?? null;
  }, [expanded]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Header />
      <main className="px-4 pb-24 pt-20">
        <Hero />
        <ProjectsLedger
          expandedProject={expandedProject}
          lenisRef={lenisRef}
          projects={projects}
          onToggleExpanded={(id) =>
            setExpanded((prev) => (prev?.id === id ? null : { id }))
          }
        />
      </main>
      <div
        className="fixed bottom-4 right-4 z-50"
        style={{
          paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
        }}
      >
        <ThemeToggle theme={theme} onChange={setTheme} />
      </div>
    </div>
  );
}
