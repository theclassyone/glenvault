"use client";

import React, { useEffect, useRef, useState } from "react";

export function StarrySky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const rotationOffset = useRef(0);
  const autoRotationSpeed = 0.0005;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: { x: number; y: number; size: number; opacity: number; distance: number; angle: number }[] = [];
    const starCount = 1000;

    // Initialize stars in a circular distribution
    for (let i = 0; i < starCount; i++) {
      const distance = Math.random() * Math.max(width, height) * 0.8;
      const angle = Math.random() * Math.PI * 2;
      stars.push({
        x: 0,
        y: 0,
        size: Math.random() * 1.5,
        opacity: Math.random() * 0.4 + 0.1,
        distance,
        angle,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      rotationOffset.current += autoRotationSpeed;

      const centerX = width / 2;
      const centerY = height * 1.2; // Positioned slightly below the bottom

      stars.forEach((star) => {
        const currentAngle = star.angle + rotationOffset.current;
        const x = centerX + Math.cos(currentAngle) * star.distance;
        const y = centerY + Math.sin(currentAngle) * star.distance;

        if (x >= 0 && x <= width && y >= 0 && y <= height) {
          ctx.beginPath();
          ctx.arc(x, y, star.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
          ctx.fill();
        }
      });

      requestRef.current = requestAnimationFrame(render);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);
    requestRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartPos.current.x;
    rotationOffset.current += dx * 0.0001;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`fixed inset-0 z-0 pointer-events-auto cursor-grab active:cursor-grabbing opacity-30 select-none`}
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
