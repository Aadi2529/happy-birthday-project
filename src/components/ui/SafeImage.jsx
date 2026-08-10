import { useState } from 'react';

const DEFAULT_FALLBACK = '/assets/wp2.jpeg';

/**
 * SafeImage — loads an image, handles onError with a fallback,
 * and supports lazy loading so we never render a broken <img>.
 */
export default function SafeImage({
  src,
  alt = '',
  fallback = DEFAULT_FALLBACK,
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [source, setSource] = useState(src);

  const handleError = () => {
    if (source !== fallback) setSource(fallback);
  };

  return (
    <img
      src={source}
      alt={alt}
      className={className}
      loading={loading}
      onError={handleError}
      {...props}
    />
  );
}
