import { useState } from 'react';
import cx from '../../utils/cx.js';
import { LOGO_PATHS, siteConfig } from '../../data/site.js';
import './Logo.css';

/**
 * Temporary brand fallback shown ONLY while the official logo PNG files are
 * not present in the project (see `siteConfig.logoAssetsProvided`).
 * It is replaced automatically by the untouched original artwork once enabled.
 */
function LogoFallback({ variant, className }) {
  return (
    <span
      className={cx('logo-fallback', `logo-fallback--${variant}`, className)}
      role="img"
      aria-label="KLYVEN"
    >
      <span className="logo-fallback__mark" aria-hidden="true">
        <span className="logo-fallback__k">K</span>
      </span>
      {variant === 'full' ? (
        <span className="logo-fallback__word" aria-hidden="true">
          KLYVEN
        </span>
      ) : null}
    </span>
  );
}

/**
 * Official KLYVEN logo.
 * - variant="full" → horizontal logo (header, footer)
 * - variant="icon" → circular emblem (compact spots)
 *
 * The original image is never recoloured, cropped or distorted: height is
 * constrained and width is derived from the file's own aspect ratio.
 */
export default function Logo({ variant = 'full', className, alt = 'KLYVEN', ...rest }) {
  const [failed, setFailed] = useState(false);
  const useImage = siteConfig.logoAssetsProvided && !failed;

  if (!useImage) {
    return <LogoFallback variant={variant} className={className} />;
  }

  return (
    <img
      src={LOGO_PATHS[variant]}
      alt={alt}
      className={cx('logo', `logo--${variant}`, className)}
      onError={() => setFailed(true)}
      draggable="false"
      decoding="async"
      {...rest}
    />
  );
}
