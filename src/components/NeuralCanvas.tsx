"use client";

import { useEffect, useRef } from "react";

// Upper bound on particles. Neighbour links are checked pair by pair, so the
// cost grows with the square of this number; the old area-based count reached
// ~700 particles (~250k checks a frame) on large monitors.
const MAX_PARTICLES = 140;
const LINK_DISTANCE = 80;

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // The gravity effect follows a mouse; touch and pen get the plain field.
    const finePointer = window.matchMedia("(pointer: fine)");

    let particles: Particle[] = [];
    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 150,
      visualRadius: 15,
      speed: 0,
    };

    let lastMouseX = -1000;
    let lastMouseY = -1000;

    // Over interactive or reading surfaces the effect steps aside so it never
    // competes with the content under the pointer. The system cursor always
    // stays visible.
    const cardSelector = '.kinetic-card, .kinetic-card-low, .contact-meta, a, button, [role="button"], input, select, textarea';

    const resetMouse = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      lastMouseX = -1000;
      lastMouseY = -1000;
      mouse.speed = 0;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest(cardSelector)) {
        resetMouse();
        return;
      }

      if (lastMouseX !== -1000) {
        const dx = event.clientX - lastMouseX;
        const dy = event.clientY - lastMouseY;
        mouse.speed += Math.sqrt(dx * dx + dy * dy) * 0.18;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      isSecondary: boolean;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = Math.random() * 30 + 1;
        this.isSecondary = Math.random() > 0.5;
      }

      draw(isLightMode: boolean) {
        ctx!.fillStyle = isLightMode
          ? (this.isSecondary ? "#1d4ed8" : "#d62b1e")
          : (this.isSecondary ? "#4c8dff" : "#ff4433");
        ctx!.fillRect(this.x, this.y, this.size, this.size);
      }

      settle() {
        this.x -= (this.x - this.baseX) / 15;
        this.y -= (this.y - this.baseY) / 15;
      }

      update() {
        if (mouse.x === -1000) {
          this.settle();
          return;
        }

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance >= mouse.radius) {
          this.settle();
          return;
        }

        if (distance < mouse.visualRadius) {
          // Swallowed by the event horizon: respawn on a random viewport edge.
          const edge = Math.floor(Math.random() * 4);
          if (edge === 0) { this.x = Math.random() * width; this.y = 0; }
          else if (edge === 1) { this.x = width; this.y = Math.random() * height; }
          else if (edge === 2) { this.x = Math.random() * width; this.y = height; }
          else { this.x = 0; this.y = Math.random() * height; }
          this.baseX = this.x;
          this.baseY = this.y;
          return;
        }

        // Gravitational pull plus an orbital swirl, spiralling in.
        const pullForce = (mouse.radius - distance) / mouse.radius;
        const pull = pullForce * (this.density * 0.12 + 1.2);
        const orbit = pullForce * 1.6;
        this.x += (dx / distance) * pull + (-dy / distance) * orbit;
        this.y += (dy / distance) * pull + (dx / distance) * orbit;
      }
    }

    const initCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(MAX_PARTICLES, Math.round((width * height) / 9000));
      particles = Array.from({ length: count }, () => new Particle());
    };

    const connect = (isLightMode: boolean) => {
      ctx.lineWidth = 0.5;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance >= LINK_DISTANCE) continue;
          const opacityValue = 1 - distance / LINK_DISTANCE;
          ctx.strokeStyle = isLightMode
            ? `rgba(20, 22, 26, ${opacityValue * 0.32})`
            : `rgba(140, 160, 190, ${opacityValue * 0.25})`;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    };

    const drawBlackHole = (isLightMode: boolean) => {
      if (mouse.x === -1000) return;
      const r = mouse.visualRadius;

      ctx.save();
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, r * 0.3, mouse.x, mouse.y, r * 2.2);
      if (isLightMode) {
        grad.addColorStop(0, "rgba(20, 22, 26, 1)");
        grad.addColorStop(0.35, "rgba(29, 78, 216, 0.75)");
        grad.addColorStop(0.7, "rgba(214, 43, 30, 0.35)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        grad.addColorStop(0, "rgba(10, 10, 12, 1)");
        grad.addColorStop(0.35, "rgba(255, 68, 51, 0.85)");
        grad.addColorStop(0.7, "rgba(76, 141, 255, 0.45)");
        grad.addColorStop(1, "rgba(19, 20, 23, 0)");
      }
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, r * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isLightMode ? "#131417" : "#000000";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = isLightMode ? "rgba(29, 78, 216, 0.6)" : "rgba(255, 68, 51, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (moving: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const isLightMode = document.documentElement.getAttribute("data-theme") === "light";

      mouse.speed *= 0.93;
      mouse.visualRadius = 15 + Math.min(mouse.speed, 40);
      mouse.radius = 110 + mouse.visualRadius * 2.5;

      for (const p of particles) {
        p.draw(isLightMode);
        if (moving) p.update();
      }
      connect(isLightMode);
      if (moving) drawBlackHole(isLightMode);
    };

    const loop = () => {
      drawFrame(true);
      animationFrameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    };

    // Reduced motion gets one still frame; otherwise animate only while the
    // tab is visible.
    const start = () => {
      stop();
      if (reducedMotion.matches) {
        resetMouse();
        drawFrame(false);
        return;
      }
      if (!document.hidden) loop();
    };

    const handleVisibility = () => (document.hidden ? stop() : start());
    const handleResize = () => {
      initCanvas();
      start();
    };
    // Theme switches repaint the still frame under reduced motion.
    const themeObserver = new MutationObserver(() => {
      if (reducedMotion.matches) drawFrame(false);
    });

    initCanvas();
    start();

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", resetMouse);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", start);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", resetMouse);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", start);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div id="interactive-bg" aria-hidden="true">
      <canvas ref={canvasRef} id="neural-canvas" />
    </div>
  );
}
