import React from 'react'

interface StarItem {
  id: number
  top: string
  left: string
  size: number
  duration: number
  delay: number
  kind: 'sparkle' | 'dot'
  maxOpacity: number
}

// Carefully placed around open pastel space so the center hero text stays crisp and uncluttered
const STARS: StarItem[] = [
  // Delicate 4-point celestial sparkles
  { id: 1, top: '9%', left: '11%', size: 17, duration: 4.8, delay: 0.1, kind: 'sparkle', maxOpacity: 0.84 },
  { id: 2, top: '15%', left: '27%', size: 13, duration: 6.2, delay: 1.6, kind: 'sparkle', maxOpacity: 0.72 },
  { id: 3, top: '10%', left: '46%', size: 14, duration: 6.8, delay: 0.5, kind: 'sparkle', maxOpacity: 0.68 },
  { id: 4, top: '14%', left: '84%', size: 18, duration: 5.3, delay: 2.1, kind: 'sparkle', maxOpacity: 0.82 },
  { id: 5, top: '26%', left: '17%', size: 14, duration: 5.9, delay: 2.8, kind: 'sparkle', maxOpacity: 0.75 },
  { id: 6, top: '31%', left: '91%', size: 16, duration: 4.9, delay: 0.9, kind: 'sparkle', maxOpacity: 0.78 },
  { id: 7, top: '49%', left: '8%', size: 18, duration: 6.6, delay: 1.9, kind: 'sparkle', maxOpacity: 0.82 },
  { id: 8, top: '56%', left: '92%', size: 15, duration: 5.7, delay: 0.3, kind: 'sparkle', maxOpacity: 0.76 },
  { id: 9, top: '69%', left: '14%', size: 14, duration: 5.4, delay: 3.2, kind: 'sparkle', maxOpacity: 0.74 },
  { id: 10, top: '76%', left: '82%', size: 17, duration: 6.1, delay: 1.2, kind: 'sparkle', maxOpacity: 0.82 },
  { id: 11, top: '85%', left: '25%', size: 15, duration: 6.4, delay: 2.5, kind: 'sparkle', maxOpacity: 0.74 },
  { id: 12, top: '87%', left: '68%', size: 14, duration: 5.1, delay: 0.7, kind: 'sparkle', maxOpacity: 0.76 },
  { id: 13, top: '23%', left: '74%', size: 12, duration: 5.8, delay: 3.5, kind: 'sparkle', maxOpacity: 0.68 },
  { id: 14, top: '81%', left: '90%', size: 13, duration: 6.3, delay: 1.8, kind: 'sparkle', maxOpacity: 0.72 },
  { id: 15, top: '72%', left: '42%', size: 13, duration: 5.6, delay: 2.3, kind: 'sparkle', maxOpacity: 0.66 },

  // Whisper-soft pinpoint starlight dots
  { id: 16, top: '6%', left: '21%', size: 4, duration: 4.5, delay: 0.4, kind: 'dot', maxOpacity: 0.72 },
  { id: 17, top: '12%', left: '60%', size: 3.5, duration: 5.2, delay: 1.9, kind: 'dot', maxOpacity: 0.64 },
  { id: 18, top: '19%', left: '8%', size: 4, duration: 5.9, delay: 1.1, kind: 'dot', maxOpacity: 0.68 },
  { id: 19, top: '23%', left: '37%', size: 3.5, duration: 6.5, delay: 2.9, kind: 'dot', maxOpacity: 0.6 },
  { id: 20, top: '27%', left: '80%', size: 4, duration: 4.8, delay: 0.6, kind: 'dot', maxOpacity: 0.7 },
  { id: 21, top: '36%', left: '21%', size: 3.5, duration: 6.0, delay: 2.4, kind: 'dot', maxOpacity: 0.62 },
  { id: 22, top: '40%', left: '87%', size: 4, duration: 5.4, delay: 3.6, kind: 'dot', maxOpacity: 0.68 },
  { id: 23, top: '45%', left: '13%', size: 3.5, duration: 6.2, delay: 1.4, kind: 'dot', maxOpacity: 0.64 },
  { id: 24, top: '60%', left: '19%', size: 4, duration: 4.9, delay: 2.6, kind: 'dot', maxOpacity: 0.68 },
  { id: 25, top: '63%', left: '86%', size: 3.5, duration: 5.8, delay: 0.2, kind: 'dot', maxOpacity: 0.64 },
  { id: 26, top: '71%', left: '33%', size: 3.5, duration: 6.7, delay: 3.1, kind: 'dot', maxOpacity: 0.6 },
  { id: 27, top: '75%', left: '62%', size: 4, duration: 5.3, delay: 1.0, kind: 'dot', maxOpacity: 0.68 },
  { id: 28, top: '80%', left: '9%', size: 4, duration: 5.6, delay: 2.1, kind: 'dot', maxOpacity: 0.72 },
  { id: 29, top: '85%', left: '49%', size: 3.5, duration: 6.3, delay: 0.8, kind: 'dot', maxOpacity: 0.62 },
  { id: 30, top: '91%', left: '57%', size: 4, duration: 5.1, delay: 2.8, kind: 'dot', maxOpacity: 0.68 },
  { id: 31, top: '93%', left: '17%', size: 3.5, duration: 5.7, delay: 1.5, kind: 'dot', maxOpacity: 0.66 },
  { id: 32, top: '94%', left: '81%', size: 4, duration: 5.4, delay: 2.2, kind: 'dot', maxOpacity: 0.7 },
  { id: 33, top: '9%', left: '93%', size: 3.5, duration: 6.1, delay: 0.8, kind: 'dot', maxOpacity: 0.66 },
]

const SparkleBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {STARS.map((star) => (
        <span
          key={star.id}
          className="pastel-star"
          style={
            {
              top: star.top,
              left: star.left,
              '--star-max-opacity': star.maxOpacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            } as React.CSSProperties
          }
        >
          {star.kind === 'sparkle' ? (
            <svg
              width={star.size}
              height={star.size}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                filter:
                  'drop-shadow(0 0 5px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 2px rgba(214, 108, 152, 0.32))',
              }}
            >
              <path
                d="M12 0.5C12.9 8.1 15.9 11.1 23.5 12C15.9 12.9 12.9 15.9 12 23.5C11.1 15.9 8.1 12.9 0.5 12C8.1 11.1 11.1 8.1 12 0.5Z"
                fill="#FFFFFF"
              />
            </svg>
          ) : (
            <span
              className="block rounded-full bg-white"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                boxShadow:
                  '0 0 6px rgba(255, 255, 255, 0.95), 0 0 2px rgba(214, 108, 152, 0.28)',
              }}
            />
          )}
        </span>
      ))}
    </div>
  )
}

export default SparkleBackground
