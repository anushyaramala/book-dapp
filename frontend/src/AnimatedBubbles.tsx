import { useEffect, useRef } from 'react';

type Bubble = {
  x: number;
  y: number;
  z: number; // depth (0..1)
  radius: number;
  speedY: number;
  driftX: number;
  hue: number;
  alpha: number;
};

export default function AnimatedBubbles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { alpha: true })!;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    let width = 0;
    let height = 0;
    const bubbles: Bubble[] = [];

    const CRYPTO_HUES = [220, 265, 190, 290, 205]; // blue, indigo, teal, purple, cyan

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnBubble(): Bubble {
      const z = Math.random();
      const baseRadius = 4 + Math.random() * 10; // small bubbles
      const radius = baseRadius * (0.6 + z * 0.8);
      return {
        x: Math.random() * width,
        y: height + radius + Math.random() * height,
        z,
        radius,
        speedY: (0.2 + Math.random() * 0.6) * (0.6 + z),
        driftX: (Math.random() - 0.5) * (0.4 + z * 0.6),
        hue: CRYPTO_HUES[(Math.random() * CRYPTO_HUES.length) | 0],
        alpha: 0.35 + Math.random() * 0.35,
      };
    }

    function init(count = 120) {
      bubbles.length = 0;
      for (let i = 0; i < count; i++) bubbles.push(spawnBubble());
    }

    function step() {
      // Clear only; leave canvas transparent so page background shows through
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.speedY;
        b.x += b.driftX * 0.5;

        if (b.y < -b.radius - 10) bubbles[i] = spawnBubble();
        if (b.x < -20) b.x = width + 20;
        if (b.x > width + 20) b.x = -20;

        const gradient = ctx.createRadialGradient(b.x - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.2, b.x, b.y, b.radius);
        gradient.addColorStop(0, `hsla(${b.hue}, 96%, 65%, ${0.75 * b.alpha})`);
        gradient.addColorStop(0.6, `hsla(${b.hue}, 90%, 60%, ${0.55 * b.alpha})`);
        gradient.addColorStop(1, `hsla(${b.hue}, 85%, 55%, 0)`);

        ctx.save();
        // depth-based shadow/glow
        ctx.shadowColor = `hsla(${b.hue}, 92%, 60%, ${0.45 + b.z * 0.3})`;
        ctx.shadowBlur = 22 + b.z * 24;
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
        // crisp edge for clarity
        ctx.strokeStyle = `hsla(${b.hue}, 95%, 70%, ${0.35 + b.z * 0.25})`;
        ctx.lineWidth = 0.6 + b.z * 0.8;
        ctx.stroke();
        ctx.restore();

        // light specular highlight
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${0.3 + b.z * 0.3})`;
        ctx.ellipse(b.x - b.radius * 0.35, b.y - b.radius * 0.45, b.radius * 0.25, b.radius * 0.15, -0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(step);
    }

    const onResize = () => {
      resize();
      init(Math.min(150, Math.floor((width * height) / 25000))); // responsive density
    };

    resize();
    init();
    step();
    window.addEventListener('resize', onResize);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      aria-hidden
    />
  );
}

