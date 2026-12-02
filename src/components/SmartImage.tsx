import React, { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallbackSrc?: string;
  fallbackText?: string;
  fallbackClassName?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  fallbackSrc,
  fallbackText,
  fallbackClassName = 'text-xs font-semibold tracking-wide text-slate-600 text-center px-2',
  alt = '',
  className = '',
  ...rest
}) => {
  const [stage, setStage] = useState<'local' | 'remote' | 'text'>('local');

  useEffect(() => {
    setStage('local');
  }, [src]);

  const handleError = () => {
    if (stage === 'local' && fallbackSrc) {
      setStage('remote');
    } else {
      setStage('text');
    }
  };

  if (stage === 'text' || !src) {
    return (
      <span className={fallbackClassName} role="img" aria-label={alt || fallbackText}>
        {fallbackText || alt}
      </span>
    );
  }

  return (
    <img
      src={stage === 'local' ? assetUrl(src) : fallbackSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading={rest.loading ?? 'lazy'}
      decoding="async"
      {...rest}
    />
  );
};
