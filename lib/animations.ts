import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function heroReveal(
  container: RefObject<HTMLElement | null>
): (() => void) | undefined {
  const root = container.current;
  if (!root) return undefined;

  const ctx = gsap.context(() => {
    const welcome = root.querySelector("[data-hero-welcome]");
    const hi = root.querySelector("[data-hero-hi]");
    const nameLetters = root.querySelectorAll("[data-hero-name-letter]");
    const nameEl = root.querySelector("[data-hero-name]");
    const roleBadge = root.querySelector("[data-hero-role-badge]");
    const desc = root.querySelector("[data-hero-desc]");
    const buttons = root.querySelector("[data-hero-buttons]");
    const stats = root.querySelectorAll("[data-hero-stat]");
    const photo = root.querySelector("[data-hero-photo]");
    const floatCards = root.querySelectorAll("[data-hero-float-card]");

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (welcome) {
      gsap.set(welcome, { opacity: 0, letterSpacing: "0.2em" });
      tl.to(welcome, {
        opacity: 1,
        letterSpacing: "0.4em",
        duration: 1.2,
      });
    }

    if (hi) {
      gsap.set(hi, { opacity: 0, y: 24 });
      tl.to(hi, { opacity: 1, y: 0, duration: 0.7 }, "-=0.6");
    }

    if (nameLetters.length) {
      gsap.set(nameLetters, { opacity: 0, y: 40, rotateX: -25 });
      tl.to(
        nameLetters,
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.55,
          stagger: 0.05,
        },
        "-=0.4"
      );
    }

    if (nameEl) {
      glowPulse(nameEl as HTMLElement);
    }

    if (roleBadge) {
      gsap.set(roleBadge, { opacity: 0, y: 20 });
      tl.to(roleBadge, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2");
    }

    if (desc) {
      gsap.set(desc, { opacity: 0, y: 24 });
      tl.to(desc, { opacity: 1, y: 0, duration: 0.75 }, "-=0.35");
    }

    if (buttons) {
      gsap.set(buttons.children, { opacity: 0, y: 20, scale: 0.9 });
      tl.to(
        buttons.children,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
        },
        "-=0.4"
      );
    }

    if (stats.length) {
      gsap.set(stats, { opacity: 0, y: 28 });
      tl.to(
        stats,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
        },
        "-=0.35"
      );
    }

    if (photo) {
      gsap.set(photo, { opacity: 0, x: 60 });
      tl.to(photo, { opacity: 1, x: 0, duration: 1 }, "-=0.9");
    }

    const photoFloat = root.querySelector("[data-hero-photo-float]");
    if (photoFloat) floatAnimation(photoFloat as HTMLElement);

    floatCards.forEach((el) => floatAnimation(el as HTMLElement));
  }, root);

  return () => ctx.revert();
}

export function glowPulse(element: HTMLElement): gsap.core.Tween {
  return gsap.fromTo(
    element,
    {
      textShadow:
        "0 0 20px #00e5ff, 0 0 60px rgba(0,229,255,0.4)",
    },
    {
      textShadow:
        "0 0 40px #00e5ff, 0 0 100px rgba(0,229,255,0.6)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    }
  );
}

export function floatAnimation(element: HTMLElement): gsap.core.Tween {
  return gsap.to(element, {
    y: -15,
    duration: 3,
    ease: "power1.inOut",
    yoyo: true,
    repeat: -1,
  });
}

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
};

export function particlesInit(canvas: HTMLCanvasElement): () => void {
  const ctx2d = canvas.getContext("2d");
  if (!ctx2d) return () => undefined;

  const colors = ["#00e5ff", "#ffffff33", "#0055ff55"];
  const particles: Particle[] = [];
  const count = 80;
  let width = 0;
  let height = 0;
  let raf = 0;
  let mouseX = -9999;
  let mouseY = -9999;

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx2d.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  };

  const initParticles = () => {
    particles.length = 0;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        color: colors[i % colors.length] ?? "#00e5ff",
      });
    }
  };

  const onMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  };

  const onLeave = () => {
    mouseX = -9999;
    mouseY = -9999;
  };

  const tick = () => {
    ctx2d.clearRect(0, 0, width, height);

    for (const p of particles) {
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.hypot(dx, dy);
      if (dist < 120 && dist > 0) {
        const force = (120 - dist) / 120;
        p.x += (dx / dist) * force * 2;
        p.y += (dy / dist) * force * 2;
      }

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      p.x = Math.max(0, Math.min(width, p.x));
      p.y = Math.max(0, Math.min(height, p.y));
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i]!;
        const b = particles[j]!;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 100) {
          const alpha = (1 - d / 100) * 0.35;
          ctx2d.strokeStyle = `rgba(0,229,255,${alpha})`;
          ctx2d.lineWidth = 0.6;
          ctx2d.beginPath();
          ctx2d.moveTo(a.x, a.y);
          ctx2d.lineTo(b.x, b.y);
          ctx2d.stroke();
        }
      }
    }

    for (const p of particles) {
      ctx2d.beginPath();
      ctx2d.fillStyle = p.color;
      ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx2d.fill();
    }

    raf = requestAnimationFrame(tick);
  };

  resize();
  initParticles();
  window.addEventListener("resize", resize);
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", onLeave);
  tick();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("mousemove", onMove);
    canvas.removeEventListener("mouseleave", onLeave);
  };
}

export function scrollReveal(scope: HTMLElement = document.body): () => void {
  const ctx = gsap.context(() => {
    const elements = scope.querySelectorAll<HTMLElement>("[data-reveal]");

    elements.forEach((el) => {
      const hasChildren = el.hasAttribute("data-reveal-stagger");
      const target = hasChildren
        ? (Array.from(el.children) as HTMLElement[])
        : el;

      gsap.from(target, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: hasChildren ? 0.1 : 0,
      });
    });
  }, scope);

  return () => ctx.revert();
}

export function cardHoverGlow(card: HTMLElement): {
  enter: () => void;
  leave: () => void;
} {
  return {
    enter: () => {
      gsap.to(card, {
        boxShadow: "0 0 40px rgba(0,229,255,0.15)",
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
      });
    },
    leave: () => {
      gsap.to(card, {
        boxShadow: "0 0 0px transparent",
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    },
  };
}

export function navScrollEffect(nav: HTMLElement): () => void {
  const onScroll = () => {
    const y = window.scrollY;
    const active = y > 50;
    nav.style.backgroundColor = active ? "rgba(5,5,5,0.92)" : "rgba(5,5,5,0.7)";
    nav.style.backdropFilter = active ? "blur(28px)" : "blur(24px)";
    nav.style.borderBottomColor = active
      ? "rgba(0,229,255,0.35)"
      : "rgba(0,229,255,0.12)";
    nav.style.boxShadow = active
      ? "0 8px 32px rgba(0,0,0,0.45)"
      : "none";
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}
