'use client';

import { motion } from 'framer-motion';

export function CapabilityFilterTabs({ tabs, value, onChange, layoutId = 'capability-filter-pill' }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter service capabilities">
      {tabs.map((tab) => {
        const isActive = tab.value === value;

        return (
          <motion.button
            key={tab.value}
            type="button"
            data-liquid-glass="off"
            aria-pressed={isActive}
            onClick={() => onChange(tab.value)}
            whileTap={{ scale: 0.97 }}
            className={`relative isolate inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${
              isActive ? 'text-white' : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-950'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                initial={false}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 rounded-full border border-slate-700 bg-slate-950 shadow-[0_6px_18px_rgba(15,23,42,0.18)]"
                transition={{ type: 'spring', stiffness: 520, damping: 42, mass: 0.8 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

export default CapabilityFilterTabs;
