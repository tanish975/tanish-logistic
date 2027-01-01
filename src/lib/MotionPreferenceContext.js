import { createContext, useContext } from 'react';
import { MotionConfig } from 'framer-motion';

const ALWAYS_ON_MOTION = Object.freeze({ motionEnabled: true });

export const MotionPreferenceContext = createContext(ALWAYS_ON_MOTION);

/** Keep decorative and interactive motion enabled site-wide. */
export function MotionPreferenceProvider({ children }) {
  return (
    <MotionPreferenceContext.Provider value={ALWAYS_ON_MOTION}>
      <MotionConfig reducedMotion="never">{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
