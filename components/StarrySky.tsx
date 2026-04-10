"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface StarrySkyProps {
  interactive?: boolean;
  speedMultiplier?: number;
}

export function StarrySky({ interactive = true, speedMultiplier = 1 }: StarrySkyProps) {
  const { theme, customTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const rotationOffset = useRef(0);
  const scrollOffset = useRef(0);
  const autoRotationSpeed = 0.0005 * speedMultiplier;

  // Determine if the theme is "bright"
  const isBright = theme === "light" || theme === "github-light";
  const starBaseColor = isBright ? "100, 116, 139" : "255, 255, 255"; // Grey (slate-500) or White

  const themeRef = useRef({ customTheme, starBaseColor });
  useEffect(() => {
    themeRef.current = { customTheme, starBaseColor };
  }, [customTheme, starBaseColor]);

  useEffect(() => {
    const handleScroll = () => {
      scrollOffset.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const starCount = Math.min(1000, Math.floor((width * height) / 2000));

    const stars: { size: number; opacity: number; distance: number; angle: number; depth: number }[] = [];

    for (let i = 0; i < starCount; i++) {
      const distance = Math.random() * Math.max(width, height) * 0.8;
      const angle = Math.random() * Math.PI * 2;
      const depth = Math.random() * 0.8 + 0.2;
      stars.push({
        size: Math.random() * 2.2 * depth,
        opacity: Math.random() * 0.6 + 0.2,
        distance,
        angle,
        depth,
      });
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(requestRef.current);
      } else {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = requestAnimationFrame(render);
      }
    };

    // --- Shooting Stars & Explosions ---
    interface ShootingStar {
      startX: number;
      startY: number;
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      progress: number;
      speed: number;
      opacity: number;
      size: number;
      shouldExplode: boolean;
      trail: { x: number; y: number }[];
    }

    interface Explosion {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      opacity: number;
      life: number; // 0 to 1
    }

    const shootingStars: ShootingStar[] = [];
    const explosions: Explosion[] = [];

    const spawnShootingStar = () => {
      // Periodic chance to spawn a cluster (approx every 1.5 - 2.5 minutes on average at 60fps)
      if (Math.random() > 0.9998) {
        const clusterSize = 1 + Math.floor(Math.random() * 3); // 1 to 3 stars
        
        for (let i = 0; i < clusterSize; i++) {
          const shouldExplode = Math.random() > 0.5;
          
          // Staggered start positions and times
          const startX = width + 100 + (Math.random() * 150);
          const startY = -100 + Math.random() * (height * 0.2);
          
          let targetX, targetY;
          if (shouldExplode) {
            targetX = width * (0.05 + Math.random() * 0.7);
            targetY = height * (0.2 + Math.random() * 0.5);
          } else {
            // Fly across to the far left/bottom
            targetX = -200 - Math.random() * 200;
            targetY = height * (0.6 + Math.random() * 0.5);
          }
          
          shootingStars.push({
            startX,
            startY,
            x: startX,
            y: startY,
            targetX,
            targetY,
            progress: -(i * 0.4 + Math.random() * 0.2), // Much longer staggered delay
            speed: 0.0007 + Math.random() * 0.0006,
            opacity: 0.8,
            size: 1.2 + Math.random() * 2,
            shouldExplode,
            trail: []
          });
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      rotationOffset.current += autoRotationSpeed;

      const centerX = width / 2;
      const centerY = height * 1.2;

      // Draw background stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const currentAngle = star.angle + rotationOffset.current * star.depth;
        const parallaxY = scrollOffset.current * star.depth * 0.2;
        const x = centerX + Math.cos(currentAngle) * star.distance;
        const y = centerY + Math.sin(currentAngle) * star.distance - parallaxY;

        if (x >= -50 && x <= width + 50 && y >= -50 && y <= height + 50) {
          ctx.beginPath();
          ctx.arc(x, y, star.size, 0, Math.PI * 2);
          const currentTheme = themeRef.current.customTheme;
          const currentStarColor = themeRef.current.starBaseColor;
          ctx.globalAlpha = star.opacity;
          if (currentTheme.isNeon) {
            ctx.shadowBlur = 8 * star.depth;
            ctx.shadowColor = currentTheme.neonColor;
            ctx.fillStyle = currentTheme.neonColor;
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = `rgb(${currentStarColor})`;
          }
          ctx.fill();
        }
      }

      // Update and draw shooting stars
      spawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        
        s.progress += s.speed;
        
        if (s.progress < 0) continue; // Wait for delay
        
        // Ease In-Out
        const easedT = s.progress < 0.5 
          ? 2 * s.progress * s.progress 
          : 1 - Math.pow(-2 * s.progress + 2, 2) / 2;
        
        s.x = s.startX + (s.targetX - s.startX) * easedT;
        s.y = s.startY + (s.targetY - s.startY) * easedT;
        
        // Add current position to trail
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 20) s.trail.shift();

        if (s.progress >= 1) {
          // Hit target, trigger explosion scaled to star size if applicable
          if (s.shouldExplode) {
            explosions.push({
              x: s.targetX,
              y: s.targetY,
              radius: 0,
              maxRadius: s.size * (15 + Math.random() * 10), // Scaled
              opacity: 0.4, 
              life: 1
            });
          }
          shootingStars.splice(i, 1);
          continue;
        }

        // Draw trail
        const currentStarColor = themeRef.current.starBaseColor;
        ctx.shadowBlur = 0;
        // Fade out star as it reaches the end
        const fadeOut = Math.min(1, (1 - s.progress) * 5); 
        
        for (let j = 0; j < s.trail.length; j++) {
          const t = s.trail[j];
          const trailOpacity = (j / s.trail.length) * s.opacity * 0.5 * fadeOut;
          ctx.globalAlpha = trailOpacity;
          ctx.fillStyle = `rgb(${currentStarColor})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, s.size * (j / s.trail.length), 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw head
        ctx.globalAlpha = s.opacity * fadeOut;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw explosions
      for (let i = explosions.length - 1; i >= 0; i--) {
        const e = explosions[i];
        e.life -= 0.04; // Faster decay (~0.4s)
        e.radius += (e.maxRadius - e.radius) * 0.2; // Faster expansion
        
        if (e.life <= 0) {
          explosions.splice(i, 1);
          continue;
        }

        const currentStarColor = themeRef.current.starBaseColor;
        ctx.globalAlpha = e.life * e.opacity;
        ctx.strokeStyle = `rgb(${currentStarColor})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary subtle inner ring
        ctx.globalAlpha = e.life * e.opacity * 0.4;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      }

      requestRef.current = requestAnimationFrame(render);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    requestRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cancelAnimationFrame(requestRef.current);
    };
  }, [autoRotationSpeed]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!interactive) return;
    isDraggingRef.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!interactive || !isDraggingRef.current) return;
    const dx = e.clientX - dragStartPos.current.x;
    rotationOffset.current += dx * 0.0001;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    if (!interactive) return;
    isDraggingRef.current = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`fixed inset-0 z-0 pointer-events-${interactive ? "auto" : "none"} ${interactive ? "cursor-grab active:cursor-grabbing" : ""} opacity-50 select-none transition-opacity duration-500`}
      style={{ mixBlendMode: isBright ? "multiply" : "screen" }}
      aria-hidden="true"
    />
  );
}
