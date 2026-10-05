import React, { useEffect, useState, useRef } from 'react';

interface StatCounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail?: string;
  duration?: number;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  end,
  prefix = '',
  suffix = '',
  label,
  detail,
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(end);
      return;
    }

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * end);

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, end, duration]);

  const formattedNumber = count.toLocaleString('en-US');

  return (
    <div
      ref={counterRef}
      className="p-6 md:p-8 bg-[#FFF9F2] rounded-2xl border border-[#6B1425]/10 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
    >
      <div className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#6B1425] tabular-nums tracking-tight">
        <span>{prefix}</span>
        <span>{formattedNumber}</span>
        <span className="text-[#B5485D] ml-0.5">{suffix}</span>
      </div>
      <div className="mt-3 font-medium text-base sm:text-lg text-[#3A2A2D]">
        {label}
      </div>
      {detail && (
        <div className="mt-1 text-xs sm:text-sm text-[#3A2A2D]/70 font-normal">
          {detail}
        </div>
      )}
    </div>
  );
};

export default StatCounter;
