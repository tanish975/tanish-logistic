// User-configured logo URLs can be Vercel Blob assets; keep them unoptimized to avoid host allowlist failures.
/* eslint-disable @next/next/no-img-element */

/** Shared logo renderer; the configured animated asset is never swapped out. */
export function BrandLogo({ src, alt, className = '', ...imgProps }) {
  return <img {...imgProps} src={src} alt={alt} className={className} />;
}

export default BrandLogo;
