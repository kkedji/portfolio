import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { cn } from '../../lib/utils';

/** Image chargée à la demande, avec un visuel de secours si elle est indisponible. */
export function SmartImage({ src, alt, className, ...props }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn('grid place-items-center bg-gradient-to-br from-primary to-background', className)}
      >
        <BarChart3 className="h-14 w-14 text-white/40" strokeWidth={1.25} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  );
}
