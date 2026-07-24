import React from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export function ResponsiveImage({ src, alt, className }: Props) {
  // Expect src like /covers/name.jpg -> generate srcset entries for avif/webp
  const base = src.replace(/\.[^.]+$/, '');
  const avif480 = `${base}-480.avif`;
  const avif768 = `${base}-768.avif`;
  const avif1200 = `${base}-1200.avif`;
  const webp480 = `${base}-480.webp`;
  const webp768 = `${base}-768.webp`;
  const webp1200 = `${base}-1200.webp`;

  return (
    <picture>
      <source type="image/avif" srcSet={`${avif480} 480w, ${avif768} 768w, ${avif1200} 1200w`} sizes="(max-width: 768px) 100vw, 50vw" />
      <source type="image/webp" srcSet={`${webp480} 480w, ${webp768} 768w, ${webp1200} 1200w`} sizes="(max-width: 768px) 100vw, 50vw" />
      <img src={src} alt={alt} loading="lazy" className={className} />
    </picture>
  );
}

export default ResponsiveImage;
