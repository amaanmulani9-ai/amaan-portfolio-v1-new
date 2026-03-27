import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const interactiveSelector =
  "[data-cursor], a, button, input, textarea, select, label, [role='button']";

type CursorTrailProps = {
  active?: boolean;
};

export function CursorTrail({ active = true }: CursorTrailProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const shell = shellRef.current;
    const core = coreRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    if (!shell || !core || !ring || !glow) {
      return;
    }

    const lowPowerMode =
      (navigator.hardwareConcurrency ?? 8) <= 4 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

    const mouse = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5
    };
    const ringPos = { x: mouse.x, y: mouse.y };
    const glowPos = { x: mouse.x, y: mouse.y };
    let rafId = 0;
    let lastFrame = 0;
    let visible = false;
    let hovering = false;
    let pressed = false;

    document.documentElement.classList.add("has-fine-cursor");

    const setCursorState = () => {
      shell.dataset.visible = visible ? "true" : "false";
      shell.dataset.hover = hovering ? "true" : "false";
      shell.dataset.pressed = pressed ? "true" : "false";
      shell.dataset.lowPower = lowPowerMode ? "true" : "false";
    };

    const render = (time = 0) => {
      if (document.visibilityState === "hidden") {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      if (time - lastFrame < (lowPowerMode ? 1000 / 36 : 1000 / 48)) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      lastFrame = time;

      ringPos.x += (mouse.x - ringPos.x) * (lowPowerMode ? 0.18 : 0.22);
      ringPos.y += (mouse.y - ringPos.y) * (lowPowerMode ? 0.18 : 0.22);
      glowPos.x += (mouse.x - glowPos.x) * (lowPowerMode ? 0.08 : 0.12);
      glowPos.y += (mouse.y - glowPos.y) * (lowPowerMode ? 0.08 : 0.12);

      core.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      if (!lowPowerMode) {
        glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      visible = true;
      hovering = Boolean((event.target as Element | null)?.closest(interactiveSelector));
      setCursorState();
    };

    const handleDown = () => {
      pressed = true;
      setCursorState();
    };

    const handleUp = () => {
      pressed = false;
      setCursorState();
    };

    const handleLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
      setCursorState();
    };

    const handleEnter = () => {
      visible = true;
      setCursorState();
    };

    setCursorState();
    rafId = window.requestAnimationFrame(render);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-fine-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [active, prefersReducedMotion]);

  if (!active || prefersReducedMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="cursor-shell" ref={shellRef}>
      <span className="cursor-glow" ref={glowRef} />
      <span className="cursor-ring" ref={ringRef} />
      <span className="cursor-core" ref={coreRef} />
    </div>
  );
}
