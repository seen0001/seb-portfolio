"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
import type { Project } from "@/content/projects";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";

type Props = {
  lenisRef: React.RefObject<Lenis | null>;
  open: boolean;
  project: Project;
};

export function ProjectDetails({ lenisRef, open, project }: Props) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const prevOpenRef = useRef(open);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const images = project.images?.slice(0, 4) ?? [];
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = () => setLightboxSrc(null);

  useEffect(() => {
    if (!lightboxSrc) return;

    lastActiveRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastActiveRef.current?.focus();
      lastActiveRef.current = null;
    };
  }, [lightboxSrc]);

  useLayoutEffect(() => {
    const el = rootRef.current;
    const inner = innerRef.current;
    if (!el) return;
    if (!inner) return;
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    if (prefersReducedMotion) {
      el.hidden = !open;
      gsap.set(el, { clearProps: "all" });
      return;
    }

    if (!open && !wasOpen) {
      el.hidden = true;
      return;
    }

    const ctx = gsap.context(() => {
      el.hidden = false;

      const refreshScroll = () => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh(true);
      };

      if (open) {
        const targetHeight = inner.offsetHeight;
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(el, { height: "auto" });
            refreshScroll();
          },
        });

        tl.fromTo(el, { height: 0 }, { duration: 0.55, ease: "power3.out", height: targetHeight }, 0);
        tl.fromTo(el, { opacity: 0 }, { duration: 0.35, ease: "power2.out", opacity: 1 }, 0);

        gsap.fromTo(
          el.querySelectorAll("[data-detail-stagger]"),
          { opacity: 0, y: 16 },
          {
            delay: 0.08,
            duration: 0.7,
            ease: "power3.out",
            opacity: 1,
            stagger: 0.06,
            y: 0,
          },
        );
      } else {
        const startHeight = el.offsetHeight;
        const tl = gsap.timeline({
          onComplete: () => {
            el.hidden = true;
            gsap.set(el, { clearProps: "height,opacity" });
            refreshScroll();
          },
        });

        gsap.set(el, { height: startHeight });
        tl.to(el, { duration: 0.18, ease: "power2.out", opacity: 0 }, 0);
        tl.to(el, { duration: 0.42, ease: "power3.inOut", height: 0 }, 0);
      }
    }, el);

    return () => ctx.revert();
  }, [lenisRef, open, prefersReducedMotion, project.id]);

  return (
    <div id={`project-details-${project.id}`} ref={rootRef} className="overflow-hidden" style={{ height: open ? "auto" : 0 }}>
      <div ref={innerRef} className="border-b border-rule pb-10 pt-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="max-w-2xl text-[28px] leading-[1.15] tracking-[-0.02em]">{project.summary}</p>
            <div className="mt-6">
              <a className="inline-flex items-center rounded-full bg-fg px-4 py-2 text-[0.8rem] font-medium text-bg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg" href={project.href ?? "#"} rel={project.href ? "noreferrer" : undefined} target={project.href ? "_blank" : undefined} data-detail-stagger>
                See website
              </a>
            </div>
            <ul className="mt-6 space-y-2 text-[0.8rem] text-fg">
              {project.tags.map((tag) => (
                <li key={tag} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-fg" />
                  <span>{tag}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:block" />
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4">
          {(images.length ? images : Array.from({ length: 3 })).map((srcOrNil, i) => {
            const src = typeof srcOrNil === "string" ? srcOrNil : null;

            return (
              <div key={src ?? i} className="relative aspect-video overflow-hidden rounded-sm bg-[radial-gradient(circle_at_30%_30%,rgba(242,242,242,0.18),rgba(10,10,10,0)_55%),radial-gradient(circle_at_70%_70%,rgba(242,242,242,0.10),rgba(10,10,10,0)_60%)]" data-detail-stagger>
                {src ? (
                  <button
                    aria-label={`Enlarge ${project.title} screenshot ${i + 1}`}
                    className="absolute inset-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    type="button"
                    onClick={() => setLightboxSrc(src)}
                  >
                    <img alt={`${project.title} screenshot ${i + 1}`} className="h-full w-full object-cover" decoding="async" loading="lazy" src={src} />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      {lightboxSrc ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-999 grid place-items-center bg-bg/80 p-4"
          role="dialog"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="relative w-full max-w-6xl">
            <button
              ref={closeBtnRef}
              aria-label="Close image"
              className="absolute right-0 top-0 -translate-y-12 rounded-full bg-fg px-4 py-2 text-[0.8rem] font-medium text-bg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              type="button"
              onClick={closeLightbox}
            >
              Close
            </button>
            <img alt="" className="max-h-[85vh] w-full rounded-sm object-contain" decoding="async" loading="eager" src={lightboxSrc} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
