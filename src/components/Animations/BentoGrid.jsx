'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../lib/MotionPreferenceContext';

const gridColumns = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function BentoGrid({ items, className = '', cols = 3, ...props }) {
  const { motionEnabled } = useMotionPreference();
  const shouldReduceMotion = !motionEnabled;

  return (
    <div className={`grid ${gridColumns[cols] || gridColumns[3]} gap-4 sm:gap-5 ${className}`} {...props}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const spanClass = item.colSpan === 2 && cols >= 3 ? 'lg:col-span-2' : '';
        const cardClassName = 'glow-edge group relative isolate flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-300 hover:border-sky-400/70 hover:shadow-xl hover:shadow-sky-950/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:min-h-[300px] sm:p-7';
        const cardContent = (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sky-100/70 opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
            />
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                {Icon && (
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-700 transition-colors duration-300 group-hover:border-sky-200 group-hover:bg-sky-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                {item.badge && (
                  <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {item.features?.length > 0 && (
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600">
                  {item.features.slice(0, 3).map((feature, featureIndex) => (
                    <li key={`${featureIndex}-${feature}`} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.href && (
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold text-sky-700">
                  {item.linkLabel || 'Explore service'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              )}
            </div>
          </>
        );

        return (
          <motion.article
            key={item.id || index}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : index * 0.07, ease: 'easeOut' }}
            className={`h-full ${spanClass}`}
          >
            {item.href ? (
              <Link href={item.href} className={cardClassName}>
                {cardContent}
              </Link>
            ) : (
              <div className={cardClassName}>{cardContent}</div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}

export default BentoGrid;
