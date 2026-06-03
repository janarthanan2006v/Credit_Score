"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CreditScoreGaugeProps {
  score: number;
  className?: string;
}

export function CreditScoreGauge({ score, className }: CreditScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(300);
  
  // Normalized score for rotation (300-900 -> 0-100)
  const normalizedValue = Math.min(Math.max(score, 300), 900);
  const percentage = ((normalizedValue - 300) / (900 - 300)) * 100;
  
  // Rotation for the needle: -90deg to 90deg (180 deg total range)
  const needleRotation = (percentage / 100) * 180 - 90;

  useEffect(() => {
    const duration = 1500;
    const start = 300;
    const end = score;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(start + (end - start) * easedProgress);
      
      setDisplayScore(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const getScoreColor = (val: number) => {
    if (val < 550) return 'text-destructive';
    if (val < 650) return 'text-orange-500';
    if (val < 750) return 'text-secondary';
    return 'text-green-500';
  };

  const getScoreLabel = (val: number) => {
    if (val < 550) return 'Poor';
    if (val < 650) return 'Fair';
    if (val < 750) return 'Good';
    return 'Excellent';
  };

  return (
    <div className={cn("relative flex flex-col items-center justify-center", className)}>
      <svg width="240" height="150" viewBox="0 0 240 150" className="drop-shadow-2xl">
        {/* Background Arc */}
        <path
          d="M 30 130 A 90 90 0 0 1 210 130"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-muted/20"
          strokeLinecap="round"
        />
        
        {/* Progress Arc */}
        <motion.path
          d="M 30 130 A 90 90 0 0 1 210 130"
          fill="none"
          stroke="url(#gauge-gradient)"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: percentage / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <defs>
          <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--destructive))" />
            <stop offset="50%" stopColor="hsl(var(--warning))" />
            <stop offset="100%" stopColor="hsl(var(--success))" />
          </linearGradient>
        </defs>

        {/* Needle */}
        <motion.g
          initial={{ rotate: -90 }}
          animate={{ rotate: needleRotation }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ originX: "120px", originY: "130px" }}
        >
          <line
            x1="120"
            y1="130"
            x2="120"
            y2="40"
            stroke="currentColor"
            strokeWidth="3"
            className="text-foreground"
          />
          <circle cx="120" cy="130" r="8" fill="currentColor" className="text-foreground" />
        </motion.g>
      </svg>

      <div className="absolute top-[80px] text-center flex flex-col">
        <span className={cn("text-4xl font-code font-bold", getScoreColor(displayScore))}>
          {displayScore}
        </span>
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mt-1">
          {getScoreLabel(displayScore)}
        </span>
      </div>
    </div>
  );
}
