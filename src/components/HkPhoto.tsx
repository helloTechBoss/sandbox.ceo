/** Self-hosted Hong Kong photographs (CC0 or public domain, sources in public/hk/SOURCES.md). */
export type HkPhotoName =
  | 'central-dusk' | 'central-towers' | 'harbour-aerial' | 'harbour-sunset' | 'ifc-twilight'
  | 'peak-night' | 'star-ferry' | 'tram-motion' | 'tram-street' | 'wanchai-dusk' | 'west-kowloon-night';

export default function HkPhoto({ name, className, sizes = '100vw', priority = false, style }: {
  name: HkPhotoName; className?: string; sizes?: string; priority?: boolean; style?: React.CSSProperties;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/hk/${name}.webp`}
      srcSet={`/hk/${name}-800.webp 800w, /hk/${name}.webp 1920w`}
      sizes={sizes}
      alt=""
      aria-hidden="true"
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
