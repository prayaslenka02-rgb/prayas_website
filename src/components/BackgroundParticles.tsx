import React, { useEffect, useRef } from 'react';
import { ThemeStance } from '../types';

interface BackgroundParticlesProps {
  stance: ThemeStance;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
}

export const BackgroundParticles: React.FC<BackgroundParticlesProps> = ({ stance }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Color palettes based on Ninja Stance
    const getColors = () => {
      switch (stance) {
        case 'crimson':
          return ['rgba(220, 38, 38, 0.6)', 'rgba(239, 68, 68, 0.4)', 'rgba(185, 28, 28, 0.3)', 'rgba(254, 202, 202, 0.5)'];
        case 'jade':
          return ['rgba(16, 185, 129, 0.6)', 'rgba(52, 211, 153, 0.4)', 'rgba(5, 150, 105, 0.3)', 'rgba(167, 243, 208, 0.5)'];
        case 'shadow':
        default:
          return ['rgba(6, 182, 212, 0.5)', 'rgba(148, 163, 184, 0.4)', 'rgba(226, 232, 240, 0.3)', 'rgba(239, 68, 68, 0.4)'];
      }
    };

    const colors = getColors();
    const particleCount = 45;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3.5 + 1,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: Math.random() * 0.8 + 0.2,
        opacity: Math.random() * 0.7 + 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        // Draw leaf / ember petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.8, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [stance]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
};
