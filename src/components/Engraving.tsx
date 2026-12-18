import { useEffect, useRef } from 'react';

// A guilloché engraving drawn in polar coordinates. Only the outer edge responds to the pointer.
export function Engraving({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    let frame = 0,
      last = 0,
      time = phaseRef.current,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      visible = true;
    let dark = root.dataset.theme !== 'light';
    const tau = 2 * Math.PI;
    const draw = () => {
      const c = ctx;
      c.clearRect(0, 0, 900, 900);
      c.save();
      c.translate(450 + x * 8, 449 + y * 9);
      c.lineWidth = 0.82;
      const ink = dark ? '#f1c35e' : '#996905';
      const tint = c.createLinearGradient(-370, -300, 340, 320);
      for (const [step, light, shadow] of [
        [0, '#966825', '#946d22'],
        [0.24, '#ffe39b', '#ba9139'],
        [0.43, '#946220', '#a1792c'],
        [0.65, '#ffda7c', '#ae7615'],
        [1, '#b68935', '#8f6720'],
      ] as const)
        tint.addColorStop(step, dark ? light : shadow);
      c.strokeStyle = tint;
      const phase = time * 0.31;
      // The envelope closes exactly after one revolution, including the travelling wave.
      for (let index = 0; index < 57; index++) {
        const k = index / 56;
        c.globalAlpha = (0.34 + 0.34 * Math.sin(k * 3.14)) * (dark ? 1 : 0.69);
        c.beginPath();
        for (let i = 0; i <= 250; i++) {
          const a = (i * tau) / 250;
          const r =
            229 +
            k * 137 +
            Math.sin(3 * a + phase + 4.6 * k + x * 0.46) * 54 +
            Math.sin(5 * a - phase * 0.6 + 2.55 * k + y * 0.42) * 19 +
            Math.sin(2 * a - 2 * k + phase * 0.45) * 27;
          const u = r * Math.cos(a),
            v = r * 0.93 * Math.sin(a);
          if (i) c.lineTo(u, v);
          else c.moveTo(u, v);
        }
        c.closePath();
        c.stroke();
      }
      c.fillStyle = ink;
      c.strokeStyle = ink;
      for (let j = 0; j < 3; j++) {
        const r = [300, 383, 406][j];
        c.globalAlpha = [0.64, 0.38, 0.33][j];
        c.lineWidth = j === 0 ? 1.25 : 0.85;
        c.setLineDash(j === 2 ? [1, 6] : []);
        c.beginPath();
        c.arc(0, 0, r, 0, tau);
        c.stroke();
        const a = phase * (j === 1 ? -0.65 : 0.4) + [3.53, 5.53, 2.61][j];
        c.beginPath();
        c.arc(r * Math.cos(a), r * Math.sin(a), j === 1 ? 4.5 : 3, 0, tau);
        c.globalAlpha = 1;
        c.fill();
      }
      // Deterministic flecks, so returning to a paused page never randomizes the composition.
      for (let i = 1; i <= 156; i++) {
        const a = 2.399963 * i + phase * 0.035,
          r = 228 + 189 * (0.5 + 0.5 * Math.cos(i * 31.97));
        c.globalAlpha = 0.46 + 0.34 * Math.sin(i * 29 + time * 0.85);
        c.beginPath();
        c.arc(r * Math.cos(a), r * Math.sin(a), 0.48 + (i % 7) * 0.13, 0, tau);
        c.fill();
      }
      c.restore();
    };
    function animate(now: number) {
      if (now - last > 41) {
        time += Math.min(now - last, 80) / 1000;
        phaseRef.current = time;
        last = now;
        x += (targetX - x) * 0.08;
        y += (targetY - y) * 0.08;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      dark = root.dataset.theme !== 'light';
      const size = Math.min(1540, Math.ceil(canvas.clientWidth * Math.min(2, devicePixelRatio)));
      if (!size) return;
      if (canvas.width !== size) {
        canvas.width = canvas.height = size;
        ctx!.setTransform(size / 900, 0, 0, size / 900, 0, 0);
      }
      draw();
      if (!reduce.matches && !paused && visible && !document.hidden)
        frame = requestAnimationFrame(animate);
    }
    function pointer(e: PointerEvent) {
      targetX = (e.clientX / innerWidth) * 2 - 1;
      targetY = (e.clientY / innerHeight) * 2 - 1;
    }
    const onScreen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    const sizeObserver = new ResizeObserver(sync);
    const themeObserver = new MutationObserver(sync);
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    sizeObserver.observe(canvas);
    onScreen.observe(canvas);
    reduce.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', pointer, { passive: true });
    sync();
    return () => {
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      sizeObserver.disconnect();
      themeObserver.disconnect();
      reduce.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', pointer);
    };
  }, [paused]);
  return <canvas aria-hidden="true" className="engraving" ref={ref} width={900} height={900} />;
}
