'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../lib/MotionPreferenceContext';
import { BorderBeam } from '../magicui/border-beam';

const gridColumns = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(198px,auto)]',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(198px,auto)]',
};

export function BentoGrid({ items, className = '', cols = 3, ...props }) {
  const { motionEnabled } = useMotionPreference();
  const shouldReduceMotion = !motionEnabled;

  return (
    <div className={`grid ${gridColumns[cols] || gridColumns[3]} gap-4 sm:gap-5 ${className}`} {...props}>
      {items.map((item, index) => {
        const Icon = item.icon;
        const spanClass = item.colSpan === 3 && cols >= 3
          ? 'lg:col-span-3'
          : item.colSpan === 2 && cols >= 3
            ? 'lg:col-span-2'
            : '';
        const rowSpanClass = item.rowSpan === 2 && cols >= 3 ? 'lg:row-span-2' : '';
        const cardTheme = item.featured
          ? 'border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white shadow-xl shadow-sky-950/15 hover:border-sky-300/70'
          : 'border-slate-200 bg-white text-slate-950 shadow-sm hover:border-sky-400/70 hover:shadow-xl hover:shadow-sky-950/5';
        const cardClassName = `glow-edge group relative isolate flex h-full min-h-[264px] flex-col overflow-hidden rounded-2xl border p-5 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:p-6 lg:min-h-[198px] ${item.featured ? 'lg:min-h-[416px] lg:p-8' : ''} ${cardTheme}`;
        const titleTheme = item.featured ? 'text-white' : 'text-slate-950';
        const descriptionTheme = item.featured ? 'text-slate-300' : 'text-slate-600';
        const badgeTheme = item.featured
          ? 'border-sky-300/25 bg-white/5 text-sky-100'
          : 'border-slate-200 bg-white/80 text-slate-500';
        const iconTheme = item.featured
          ? 'border-sky-300/20 bg-sky-400/10 text-sky-300 group-hover:bg-sky-400/20'
          : 'border-sky-100 bg-sky-50 text-sky-700 group-hover:border-sky-200 group-hover:bg-sky-100';
        const cardContent = (
          <>
            {item.featured && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-sky-400/15 blur-3xl"
              />
            )}
            {item.featured && (
              <BorderBeam
                size={84}
                duration={5.5}
                borderWidth={1.5}
                colorFrom="#38bdf8"
                colorTo="#22d3ee"
              />
            )}
            <div className="relative z-10 flex h-full flex-col">
              {item.featuredLabel && (
                <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sky-300">
                  {item.featuredLabel}
                </p>
              )}

              <div className="flex items-start justify-between gap-4">
                {Icon && (
                  <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${iconTheme}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                {item.badge && (
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${badgeTheme}`}>
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className={`mt-5 text-lg font-bold tracking-tight sm:text-xl ${titleTheme}`}>
                {item.title}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${descriptionTheme}`}>
                {item.description}
              </p>

              {item.features?.length > 0 && (
                <ul className={`mt-4 space-y-2 text-xs leading-relaxed ${descriptionTheme}`}>
                  {item.features.slice(0, 3).map((feature, featureIndex) => (
                    <li key={`${featureIndex}-${feature}`} className="flex items-start gap-2">
                      <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${item.featured ? 'text-emerald-300' : 'text-emerald-600'}`} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.href && (
                <span className={`mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold ${item.featured ? 'text-sky-300' : 'text-sky-700'}`}>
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
            layout
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.42, delay: shouldReduceMotion ? 0 : index * 0.06, ease: 'easeOut' }}
            className={`h-full ${cols === 1 ? 'mx-auto w-full max-w-4xl' : ''} ${spanClass} ${rowSpanClass}`}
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
