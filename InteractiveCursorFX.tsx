import React, { useEffect, useRef, useState } from 'react';

interface Burst {
  id: number;
  x: number;
  y: number;
  color: string;
}

const BURST_COLORS = ['#0D9488', '#FB7185', '#0EA5E9', '#F59E0B', '#8B5CF6'];

export const InteractiveCursorFX: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100, hovering: false, visible: false });
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!enabled || !isFinePointer) return;

    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      pos.current.visible = true;
      const target = e.target as HTMLElement | null;
      pos.current.hovering = Boolean(
        target?.closest('button, a, select, input, [role="button"], label[for]')
      );
    };

    const onLeave = () => {
      pos.current.visible = false;
    };

    const onDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      const color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
      setBursts((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, color }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 450);
    };

    const tick = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.24;
      p.y += (p.ty - p.y) * 0.24;

      if (ringRef.current) {
        ringRef.current.style.opacity = p.visible ? '1' : '0';
        const scale = p.hovering ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = p.hovering ? '#FB7185' : '#0D9488';
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = p.visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${p.tx}px, ${p.ty}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, isFinePointer]);

  if (!enabled || !isFinePointer) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {/* Smooth trailing chemistry orbital ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[#0D9488] bg-teal-400/10 transition-[border-color,width,height] duration-150 opacity-0"
        style={{ willChange: 'transform' }}
      />
      {/* Precision center nucleus dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#FB7185] shadow-xs opacity-0"
        style={{ willChange: 'transform' }}
      />
      {/* Click molecular pop-up ripples */}
      {bursts.map((b) => (
        <div
          key={b.id}
          className="fixed w-10 h-10 rounded-full border-2 animate-cursor-burst"
          style={{
            left: b.x,
            top: b.y,
            borderColor: b.color,
            backgroundColor: `${b.color}22`,
          }}
        />
      ))}
    </div>
  );
};
