
import { useMotionPreference } from '../../lib/MotionPreferenceContext';

// User-selected logo URLs can be Vercel Blob assets; keep them unoptimized to avoid host allowlist failures.
/* eslint-disable @next/next/no-img-element */

const ANIMATED_LOGO_URL = '/logo-animated.svg';
const STATIC_LOGO_URL = '/logo.svg';

/**
 * Use the animated brand mark when motion is enabled, and switch to its static
 * twin when motion is disabled. User-configured logo URLs remain unchanged.
 */
export function BrandLogo({ src, alt, className = '', ...imgProps }) {
  const { motionEnabled } = useMotionPreference();
  const usesAnimatedBrandMark = src === ANIMATED_LOGO_URL;
  const displayedSrc =
    usesAnimatedBrandMark && !motionEnabled ? STATIC_LOGO_URL : src;

  return (
    <img
      {...imgProps}
      src={displayedSrc}
      alt={alt}
      className={className}
    />
  );
}

export default BrandLogo;
