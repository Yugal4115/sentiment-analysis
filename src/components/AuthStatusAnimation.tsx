import Player from 'lottie-react';
import React from 'react';

export type AuthStatus = 'success' | 'error';

const sources: Record<AuthStatus, string> = {
  // These are public Lottie JSON URLs. Feel free to swap for your own assets.
  success: 'https://assets10.lottiefiles.com/packages/lf20_w51pcehl.json', // jogging man
  error: 'https://assets10.lottiefiles.com/packages/lf20_1cazwqir.json', // angry woman
};

export function AuthStatusAnimation({
  status,
  className,
  fallbackSrc,
  alt,
}: {
  status: AuthStatus;
  className?: string;
  fallbackSrc?: string;
  alt?: string;
}) {
  const [animationData, setAnimationData] = React.useState<unknown | null>(null);

  React.useEffect(() => {
    let canceled = false;

    (async () => {
      try {
        const res = await fetch(sources[status]);
        const json = await res.json();
        if (!canceled) setAnimationData(json);
      } catch {
        // Ignore errors; fallback image will show.
      }
    })();

    return () => {
      canceled = true;
    };
  }, [status]);

  return (
    <div className={className}>
      {animationData ? (
        <Player
          animationData={animationData}
          autoplay
          loop
          style={{ width: '100%', height: '100%' }}
          rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
        />
      ) : null}

      {fallbackSrc ? (
        <img
          src={fallbackSrc}
          alt={alt ?? status}
          className="absolute inset-0 w-full h-full object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : null}
    </div>
  );
}
