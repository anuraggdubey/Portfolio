import { useEffect, useRef } from 'react';

/** A topographic print that bends toward the pointer, then settles back to rest. */
export default function ContourBand({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function draw() {
      frame = 0;
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      ctx.clearRect(0, 0, width, height);
      const colors = getComputedStyle(canvas);
      const ink = colors.getPropertyValue('--foreground');
      const orange = colors.getPropertyValue('--brand');
      const ridge = (u: number, depth: number) => {
        const peak = 0.64 + x * 0.08 - depth * 0.18;
        const shoulder = Math.exp(-Math.pow((u - peak) / 0.19, 2));
        const ripple = Math.sin(u * 13 + depth * 4 + x) * 0.035;
        return height * (0.74 + depth * 0.24 - shoulder * (0.62 - depth * 0.37 + y * 0.07) + ripple);
      };
      for (let row = 0; row < 24; row++) {
        const depth = row / 23;
        ctx.beginPath();
        for (let col = 0; col <= 120; col++) {
          const u = col / 120;
          const v = ridge(u, depth);
          if (col === 0) ctx.moveTo(0, v);
          else ctx.lineTo(u * width, v);
        }
        ctx.strokeStyle = row % 6 === 0 ? 'hsl(' + orange + ')' : 'hsl(' + ink + ' / 0.28)';
        ctx.lineWidth = row % 6 === 0 ? 1.3 : 0.7;
        ctx.stroke();
      }
      ctx.fillStyle = 'hsl(' + orange + ')';
      ctx.beginPath();
      ctx.arc(width * 0.8 - x * 5, height * 0.2 + y * 3, Math.max(3, height * 0.046), 0, Math.PI * 2);
      ctx.fill();
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.002) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      schedule();
    }
    function move(event: PointerEvent) {
      if (motion.matches || event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      targetX = 2 * (event.clientX - rect.left) / width - 1;
      targetY = 2 * (event.clientY - rect.top) / height - 1;
      schedule();
    }
    function reset() {
      targetX = targetY = 0;
      if (motion.matches) x = y = 0;
      schedule();
    }
    const size = new ResizeObserver(resize);
    const theme = new MutationObserver(schedule);
    size.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      theme.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true"
    className={compact ? 'mb-5 block h-14 w-full sm:h-20' : 'mb-7 block h-24 w-full sm:h-36'} />;
}
