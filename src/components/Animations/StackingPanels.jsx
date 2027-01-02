'use client';

import { motion } from 'framer-motion';
import { useMotionPreference } from '../../lib/MotionPreferenceContext';

export function StackingPanels({ items, className = '', ...props }) {
  const { motionEnabled } = useMotionPreference();
  const shouldReduceMotion = !motionEnabled;

  return (
    <ol className={`relative space-y-4 lg:space-y-5 lg:pb-40 ${className}`} {...props}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const stepNumber = String(index + 1).padStart(2, '0');

        return (
          <motion.li
            key={item.id || item.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: shouldReduceMotion ? 0 : index * 0.08, ease: 'easeOut' }}
            data-stack-step={stepNumber}
            className="glow-edge group relative isolate rounded-2xl border border-slate-200 bg-white/95 shadow-[0_14px_36px_rgba(15,23,42,0.08)] lg:sticky lg:top-[var(--stack-top)]"
            style={{ '--stack-top': `${6.75 + index * 2.25}rem`, zIndex: index + 1 }}
          >
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-0 top-5 w-1 rounded-r-full bg-gradient-to-b from-sky-500 via-cyan-400 to-emerald-400 opacity-85"
            />
            <div className="relative z-10 flex min-h-[148px] items-start gap-4 p-5 sm:min-h-[158px] sm:p-6">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-xs font-extrabold tracking-wide text-sky-700 ring-1 ring-inset ring-sky-100">
                {stepNumber}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              {Icon && (
                <Icon
                  className="mt-1 hidden h-5 w-5 shrink-0 text-sky-600 sm:block"
                  aria-hidden="true"
                />
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

export default StackingPanels;
