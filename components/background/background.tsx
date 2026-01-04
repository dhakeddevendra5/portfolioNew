"use client"
import React, { useEffect, useRef } from 'react';

const NeonRainBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const raindrops: Raindrop[] = [];
    
    class Raindrop {
      x: number;
      y: number;
      z: number;
      length: number;
      speed: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * (canvas?.width || window.innerWidth);
        this.y = Math.random() * -500;
        this.z = Math.random() * 0.5 + 0.5;
        this.length = Math.random() * 20 + 10;
        this.speed = Math.random() * 3 + 5;
        this.opacity = Math.random() * 0.5 + 0.5;
      }

      update() {
        this.y += this.speed * this.z;
        
        if (canvas && this.y > canvas.height) {
          this.y = Math.random() * -200;
          this.x = Math.random() * canvas.width;
          this.z = Math.random() * 0.5 + 0.5;
        }
      }

      draw() {
        if (!ctx) return;
        const size = this.z;
        ctx.strokeStyle = `rgba(0, 255, 255, ${this.opacity * this.z})`;
        ctx.lineWidth = 1 * size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length * size);
        ctx.stroke();
      }
    }

    // Create initial raindrops
    for (let i = 0; i < 150; i++) {
      raindrops.push(new Raindrop());
    }

    let animationFrameId: number;

    function animate() {
      if (!ctx || !canvas) return;
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw raindrops
      raindrops.forEach(drop => {
        drop.update();
        drop.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full"
      style={{ background: 'linear-gradient(to bottom, #000000, #001a1a)' }}
    />
  );
};

export default NeonRainBackground;