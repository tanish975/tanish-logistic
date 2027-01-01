import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { PageLoader } from '../Animations';
import { useMotionPreference } from '../../lib/MotionPreferenceContext';

/**
 * Keep the first route visible in server-rendered HTML, then animate subsequent
 * route changes. The logo loader remains a separate, accessible route cover.
 */
export function PageTransition({ children, isLoading = false }) {
  const router = useRouter();
  const { motionEnabled } = useMotionPreference();
  const routeKey = router.pathname || '/';

  return (
    <>
      <AnimatePresence initial={false}>
        {isLoading && motionEnabled && <PageLoader key="page-logo-cover" />}
      </AnimatePresence>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={routeKey}
          initial={motionEnabled ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={motionEnabled ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ duration: motionEnabled ? 0.34 : 0, ease: 'easeOut' }}
          className="min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default PageTransition;
