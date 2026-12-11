import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';

/** Shared architectural easing: fast departure, long confident settle. */
export const EASE_ARCH = [0.16, 1, 0.3, 1] as const;

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Direction the drawing "opens" from. */
  from?: 'bottom' | 'center';
}

/**
 * Photographs are unveiled like a plate being uncovered: a clip-path opens
 * while the image settles from a slight over-scale. Content stays visible if
 * JS fails (the motion only runs once mounted and in view).
 */
export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
  from = 'bottom',
}) => {
  const reduce = useReducedMotion();
  const hidden = from === 'center' ? 'inset(18% 22% 18% 22%)' : 'inset(100% 0% 0% 0%)';

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.05, delay, ease: EASE_ARCH }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        transition={{ duration: 1.4, delay, ease: EASE_ARCH }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface LineRevealProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2';
  id?: string;
}

/** Headline lines rise through a mask, one after the other. */
export const LineReveal: React.FC<LineRevealProps> = ({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.09,
  as = 'h1',
  id,
}) => {
  const reduce = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className} id={id}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={reduce ? false : { y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.95, delay: delay + index * stagger, ease: EASE_ARCH }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inView?: boolean;
}

/** Quiet supporting entrance for text that follows a focal moment. */
export const FadeUp: React.FC<FadeUpProps> = ({ children, className = '', delay = 0, inView = false }) => {
  const reduce = useReducedMotion();
  const target = { opacity: 1, y: 0, filter: 'blur(0px)' };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
      {...(inView
        ? { whileInView: target, viewport: { once: true, margin: '0px 0px -10% 0px' } }
        : { animate: target })}
      transition={{ duration: 0.7, delay, ease: EASE_ARCH }}
    >
      {children}
    </motion.div>
  );
};

interface CountUpProps {
  value: string;
  className?: string;
}

/** Counts the numeric part of values like "140+" or "100%" once in view. */
export const CountUp: React.FC<CountUpProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(match && !reduce ? '0' : value.replace(suffix, ''));

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const controls = animate(0, target, {
      duration: Math.min(1.6, 0.6 + target / 120),
      ease: EASE_ARCH,
      onUpdate: (latest) => setDisplay(String(Math.round(latest))),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
    </span>
  );
};
