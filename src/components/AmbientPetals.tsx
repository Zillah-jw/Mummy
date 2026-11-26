interface PetalSpec {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: number;
  kind: 'petal' | 'heart';
  opacity: number;
}

const FLOATING_ITEMS: PetalSpec[] = [
  { id: 1, left: '6%', duration: '21s', delay: '0s', size: 15, kind: 'petal', opacity: 0.55 },
  { id: 2, left: '14%', duration: '25s', delay: '3.5s', size: 13, kind: 'heart', opacity: 0.35 },
  { id: 3, left: '24%', duration: '19s', delay: '7s', size: 17, kind: 'petal', opacity: 0.5 },
  { id: 4, left: '37%', duration: '23s', delay: '2s', size: 12, kind: 'petal', opacity: 0.45 },
  { id: 5, left: '49%', duration: '26s', delay: '9s', size: 14, kind: 'heart', opacity: 0.32 },
  { id: 6, left: '61%', duration: '20s', delay: '4.5s', size: 16, kind: 'petal', opacity: 0.5 },
  { id: 7, left: '74%', duration: '24s', delay: '1.5s', size: 13, kind: 'heart', opacity: 0.35 },
  { id: 8, left: '84%', duration: '18s', delay: '6s', size: 16, kind: 'petal', opacity: 0.55 },
  { id: 9, left: '93%', duration: '22s', delay: '10s', size: 14, kind: 'petal', opacity: 0.45 },
];

export function AmbientPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {FLOATING_ITEMS.map((item) => (
        <div
          key={item.id}
          className="animate-petal absolute -top-8"
          style={
            {
              left: item.left,
              '--petal-duration': item.duration,
              '--petal-delay': item.delay,
            } as React.CSSProperties
          }
        >
          {item.kind === 'petal' ? (
            <svg
              width={item.size}
              height={item.size * 1.25}
              viewBox="0 0 20 25"
              style={{ opacity: item.opacity }}
            >
              <path
                d="M10 1 C15 5, 19 12, 16 19 C14 23, 6 24, 3 19 C0 13, 5 5, 10 1 Z"
                fill="#F2C7C4"
              />
            </svg>
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              style={{ opacity: item.opacity }}
            >
              <path
                d="M12 20.5 C12 20.5, 3.5 14.5, 3.5 8.8 C3.5 5.9, 5.8 3.8, 8.6 3.8 C10.3 3.8, 11.4 4.7, 12 6 C12.6 4.7, 13.7 3.8, 15.4 3.8 C18.2 3.8, 20.5 5.9, 20.5 8.8 C20.5 14.5, 12 20.5, 12 20.5 Z"
                fill="#D48B94"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export interface HugHeartParticle {
  id: number;
  left: number;
  driftX: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export function HugHeartsOverlay({ particles }: { particles: HugHeartParticle[] }) {
  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
    >
      {particles.map((heart) => (
        <div
          key={heart.id}
          className="animate-hug-heart absolute bottom-12"
          style={
            {
              left: `${heart.left}%`,
              '--drift-x': `${heart.driftX}px`,
              '--hug-duration': `${heart.duration}s`,
              '--hug-delay': `${heart.delay}s`,
            } as React.CSSProperties
          }
        >
          <svg width={heart.size} height={heart.size} viewBox="0 0 24 24">
            <path
              d="M12 21 C12 21, 3 14.6, 3 8.8 C3 5.7, 5.5 3.5, 8.4 3.5 C10.2 3.5, 11.4 4.5, 12 5.9 C12.6 4.5, 13.8 3.5, 15.6 3.5 C18.5 3.5, 21 5.7, 21 8.8 C21 14.6, 12 21, 12 21 Z"
              fill={heart.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
