import { useEffect, useRef } from 'react';
import type { ParticlePalette } from '../themes';

type ParticleType = 'rain-red' | 'rain-grey' | 'embers' | 'ethereal' | 'glitch';

interface ParticleSystemProps {
  type: ParticleType;
  palette: ParticlePalette;
}

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;

  constructor(canvas: HTMLCanvasElement, type: ParticleType, palette: ParticlePalette) {
    this.x = Math.random() * canvas.width;
    this.y = type === 'embers' ? canvas.height + Math.random() * 100 : Math.random() * canvas.height;
    
    // Vary based on type
    if (type === 'rain-red' || type === 'rain-grey') {
      this.vy = Math.random() * 5 + 2;
      this.vx = 0;
      this.radius = Math.random() * 1.5 + 0.5;
      
      const colorsRed = [`rgba(${palette.primary},`, `rgba(${palette.soft},`, `rgba(${palette.secondary},`];
      const colorsGrey = [`rgba(${palette.soft},`, `rgba(${palette.primary},`, `rgba(${palette.tertiary},`];
      const colors = type === 'rain-red' ? colorsRed : colorsGrey;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      
    } else if (type === 'embers') {
      this.vy = -(Math.random() * 3 + 1);
      this.vx = (Math.random() - 0.5) * 2;
      this.radius = Math.random() * 2 + 1;
      this.color = [`rgba(${palette.primary},`, `rgba(${palette.secondary},`, `rgba(${palette.tertiary},`][Math.floor(Math.random() * 3)];
      this.x = canvas.width / 2 + (Math.random() - 0.5) * (canvas.width * 0.8); // Cluster near center
    } else if (type === 'ethereal') {
      this.vy = (Math.random() - 0.5) * 1;
      this.vx = (Math.random() - 0.5) * 1;
      this.radius = Math.random() * 4 + 2;
      this.color = [`rgba(${palette.primary},`, `rgba(${palette.secondary},`, `rgba(${palette.tertiary},`][Math.floor(Math.random() * 3)];
    } else { // glitch
      this.vy = 0;
      this.vx = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 10 + 5);
      this.radius = Math.random() * 2;
      this.color = [`rgba(${palette.primary},`, `rgba(${palette.soft},`, `rgba(${palette.secondary},`][Math.floor(Math.random() * 3)];
      this.y = Math.random() * canvas.height;
    }

    this.alpha = Math.random();
    this.maxLife = Math.random() * 100 + 50;
    this.life = this.maxLife;
  }

  update(canvas: HTMLCanvasElement, type: ParticleType) {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;

    if (type === 'glitch') {
       if (Math.random() > 0.95) this.x += (Math.random() - 0.5) * 50; // Random horizontal jump
    }

    // Reset if off screen or dead
    if (this.y > canvas.height || this.y < -50 || this.x > canvas.width || this.x < 0 || this.life <= 0) {
      this.x = Math.random() * canvas.width;
      if (type === 'embers') {
        this.y = canvas.height + 10;
        this.x = canvas.width / 2 + (Math.random() - 0.5) * (canvas.width * 0.5);
      } else if (type === 'glitch') {
        this.x = this.vx > 0 ? 0 : canvas.width;
        this.y = Math.random() * canvas.height;
      } else {
        this.y = type.startsWith('rain') ? -10 : Math.random() * canvas.height;
      }
      this.life = this.maxLife;
      this.alpha = Math.random();
    }
  }

  draw(ctx: CanvasRenderingContext2D, type: ParticleType) {
    ctx.beginPath();
    let fade = Math.max(0, this.life / this.maxLife);
    if (type === 'ethereal') {
        // pulsing alpha
        fade = fade * (0.5 + 0.5 * Math.sin(Date.now() / 200 + this.x));
    }
    
    ctx.fillStyle = `${this.color}${this.alpha * fade})`;
    
    if (type === 'rain-red' || type === 'rain-grey') {
      // draw lines for rain
      ctx.fillRect(this.x, this.y, this.radius * 0.5, this.radius * 6);
    } else if (type === 'glitch') {
        ctx.fillRect(this.x, this.y, this.radius * 10, this.radius * 0.5);
    } else {
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add glow
    if (type === 'embers' || type === 'ethereal') {
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color + '1)';
    } else {
        ctx.shadowBlur = 0;
    }
  }
}

export function ParticleSystem({ type, palette }: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handler
    const resize = () => {
      // We want high resolution for crisp particles
      if (canvas.parentElement) {
          canvas.width = canvas.parentElement.clientWidth * 2;
          canvas.height = canvas.parentElement.clientHeight * 2;
          canvas.style.width = `${canvas.parentElement.clientWidth}px`;
          canvas.style.height = `${canvas.parentElement.clientHeight}px`;
          ctx.scale(2, 2);
      }
    };
    
    window.addEventListener('resize', resize);
    resize();

    // Init particles
    const particleCount = type.startsWith('rain') ? 150 : type === 'glitch' ? 50 : 100;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
        // pass raw width/height since we scaled the context
      particles.push(new Particle({width: canvas.width/2, height: canvas.height/2} as any, type, palette));
    }

    let animationFrameId: number;

    const render = () => {
      // Clear with slight trail effect for some types
      if (type === 'ethereal' || type === 'glitch') {
          ctx.fillStyle = `rgba(${palette.primary}, 0.08)`;
          ctx.fillRect(0, 0, canvas.width/2, canvas.height/2);
      } else {
          ctx.clearRect(0, 0, canvas.width/2, canvas.height/2);
      }

      particles.forEach(p => {
        p.update({width: canvas.width/2, height: canvas.height/2} as any, type);
        p.draw(ctx, type);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [type, palette]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen"
    />
  );
}
