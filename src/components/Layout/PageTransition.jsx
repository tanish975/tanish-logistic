import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { PageLoader } from '../Animations';

/**
 * Reuse the existing animated brand loader as the route cover instead of
 * stacking a second page-motion effect on top of it. Page content stays in the
 * server-rendered HTML, and reduced-motion users skip the cover entirely.
 */
export function PageTransition({ children, isLoading = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <AnimatePresence initial={false}>
        {isLoading && !shouldReduceMotion && (
          <PageLoader key="page-logo-cover" />
        )}
      </AnimatePresence>
      <div className="min-h-screen">{children}</div>
    </>
  );
}

export default PageTransition;
