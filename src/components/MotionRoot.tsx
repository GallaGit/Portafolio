import { useEffect } from "preact/hooks";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isFinePointer(): boolean {
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Lenis + GSAP: hero timeline, reveals, parallax, magnetic buttons, cursor.
 * Con prefers-reduced-motion no hay Lenis, scroll animations ni cursor.
 */
export default function MotionRoot() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    let tick: ((time: number) => void) | undefined;
    let ctx: gsap.Context | undefined;
    let cursorEl: HTMLDivElement | undefined;
    let cursorMove: ((e: PointerEvent) => void) | undefined;
    let cursorEnter: (() => void) | undefined;
    let cursorLeave: (() => void) | undefined;

    const teardownCursor = () => {
      if (cursorMove) window.removeEventListener("pointermove", cursorMove);
      if (cursorEnter) document.removeEventListener("pointerenter", cursorEnter);
      if (cursorLeave) document.removeEventListener("pointerleave", cursorLeave);
      cursorMove = undefined;
      cursorEnter = undefined;
      cursorLeave = undefined;
      cursorEl?.remove();
      cursorEl = undefined;
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const teardown = () => {
      ctx?.revert();
      ctx = undefined;
      if (tick) {
        gsap.ticker.remove(tick);
        tick = undefined;
      }
      gsap.ticker.lagSmoothing(500, 33);
      lenis?.destroy();
      lenis = undefined;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      teardownCursor();
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        el.style.transform = "";
      });
    };

    const setupCursor = () => {
      if (!isFinePointer()) return;
      cursorEl = document.createElement("div");
      cursorEl.className = "site-cursor";
      cursorEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(cursorEl);
      document.documentElement.classList.add("has-custom-cursor");

      const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const target = { x: pos.x, y: pos.y };

      cursorMove = (e) => {
        target.x = e.clientX;
        target.y = e.clientY;
        const over = (e.target as Element | null)?.closest("a, button, [data-magnetic], summary");
        cursorEl?.classList.toggle("is-active", Boolean(over));
      };
      cursorEnter = () => cursorEl?.classList.add("is-visible");
      cursorLeave = () => cursorEl?.classList.remove("is-visible");

      window.addEventListener("pointermove", cursorMove, { passive: true });
      document.addEventListener("pointerenter", cursorEnter);
      document.addEventListener("pointerleave", cursorLeave);

      gsap.ticker.add(() => {
        if (!cursorEl) return;
        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        // Seguimiento cercano: lerp alto + snap bajo 0.4px para precisión al apuntar.
        const ease = Math.hypot(dx, dy) < 0.4 ? 1 : 0.62;
        pos.x += dx * ease;
        pos.y += dy * ease;
        cursorEl.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      });
    };

    const boot = () => {
      teardown();
      if (prefersReducedMotion()) {
        document.querySelectorAll<HTMLElement>("[data-reveal], [data-hero]").forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        autoRaf: false,
        duration: 1.05,
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      setupCursor();

      ctx = gsap.context(() => {
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        if (hero) {
          const parts = hero.querySelectorAll<HTMLElement>("[data-hero-item]");
          gsap.set(parts, { opacity: 0, y: 36 });
          const visual = hero.querySelector<HTMLElement>(".hero-visual");
          if (visual) gsap.set(visual, { opacity: 0, scale: 0.92 });

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.to(parts, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
          });
          if (visual) {
            tl.to(
              visual,
              { opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
              "-=0.55",
            );
          }
        }

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const depth = Number(el.dataset.parallax || 24);
          gsap.to(el, {
            y: depth,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const strength = 28;
          const onMove = (e: PointerEvent) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
              x: x / strength,
              y: y / strength,
              duration: 0.18,
              ease: "power2.out",
            });
          };
          const onLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.28, ease: "power3.out" });
          };
          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
        });
      });
    };

    boot();
    media.addEventListener("change", boot);
    document.addEventListener("astro:page-load", boot);

    return () => {
      media.removeEventListener("change", boot);
      document.removeEventListener("astro:page-load", boot);
      teardown();
    };
  }, []);

  return null;
}
