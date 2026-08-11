import React from 'react';

interface AryvokLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: 'full' | 'compact' | 'light';
}

export const AryvokLogo: React.FC<AryvokLogoProps> = ({
  className = '',
  showTagline = true,
  variant = 'full',
}) => {
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center space-x-2.5 ${className}`}>
        <svg
          viewBox="0 0 280 85"
          className="h-10 sm:h-11 w-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="logoShadowCompact" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0.5" dy="1.5" stdDeviation="0.8" floodColor="#000000" floodOpacity="0.2" />
            </filter>
          </defs>
          <g filter="url(#logoShadowCompact)">
            {/* Lambda A */}
            <path
              d="M 12 36 L 28 6 L 44 36 L 37 36 L 28 17 L 19 36 Z"
              fill="#050C9C"
            />
            {/* RYVOK */}
            <text
              x="48"
              y="36"
              fill="#050C9C"
              fontFamily="'Arial Black', Arial, sans-serif"
              fontWeight="900"
              fontSize="34"
              letterSpacing="2"
            >
              RYVOK
            </text>

            {/* Line behind TECH */}
            <line x1="10" y1="58" x2="265" y2="58" stroke="#050C9C" strokeWidth="2" />
            <path d="M 265 53 L 265 58 L 268 55" fill="none" stroke="#050C9C" strokeWidth="1.5" />

            {/* Emblem circle */}
            <circle cx="58" cy="58" r="16" fill="#050C9C" />
            <circle cx="58" cy="58" r="12" fill="#16A34A" />

            {/* TECH */}
            <text
              x="85"
              y="72"
              fill="#7DD3FC"
              fontFamily="'Arial Black', Arial, sans-serif"
              fontWeight="900"
              fontSize="34"
            >
              T
            </text>
            <text
              x="115"
              y="72"
              fill="#38BDF8"
              fontFamily="'Arial Black', Arial, sans-serif"
              fontWeight="900"
              fontSize="34"
            >
              E
            </text>
            <text
              x="150"
              y="72"
              fill="#16A34A"
              fontFamily="'Arial Black', Arial, sans-serif"
              fontWeight="900"
              fontSize="34"
            >
              C
            </text>
            <text
              x="185"
              y="72"
              fill="#16A34A"
              fontFamily="'Arial Black', Arial, sans-serif"
              fontWeight="900"
              fontSize="34"
            >
              H
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <svg
        viewBox="0 0 380 120"
        className="h-14 sm:h-16 md:h-20 w-auto max-w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="logoShadowFull" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="1" floodColor="#000000" floodOpacity="0.2" />
          </filter>
        </defs>

        <g filter="url(#logoShadowFull)">
          {/* Top Line: ARYVOK */}
          {/* Lambda A */}
          <path
            d="M 50 38 L 70 8 L 90 38 L 81 38 L 70 20 L 59 38 Z"
            fill="#050C9C"
          />
          {/* RYVOK */}
          <text
            x="96"
            y="38"
            fill="#050C9C"
            fontFamily="'Arial Black', Arial, sans-serif"
            fontWeight="900"
            fontSize="40"
            letterSpacing="2.5"
          >
            RYVOK
          </text>

          {/* Middle Line: TECH with emblem & axis */}
          <line x1="30" y1="68" x2="350" y2="68" stroke="#050C9C" strokeWidth="2.5" />
          <path d="M 350 62 L 350 68 L 353 65" fill="none" stroke="#050C9C" strokeWidth="2" />

          {/* Circle Emblem */}
          <circle cx="118" cy="68" r="20" fill="#050C9C" />
          <circle cx="118" cy="68" r="15" fill="#22C55E" />

          {/* TECH Text */}
          <text
            x="150"
            y="85"
            fill="#7DD3FC"
            fontFamily="'Arial Black', Arial, sans-serif"
            fontWeight="900"
            fontSize="42"
          >
            T
          </text>
          <text
            x="188"
            y="85"
            fill="#38BDF8"
            fontFamily="'Arial Black', Arial, sans-serif"
            fontWeight="900"
            fontSize="42"
          >
            E
          </text>
          <text
            x="228"
            y="85"
            fill="#22C55E"
            fontFamily="'Arial Black', Arial, sans-serif"
            fontWeight="900"
            fontSize="42"
          >
            C
          </text>
          <text
            x="272"
            y="85"
            fill="#22C55E"
            fontFamily="'Arial Black', Arial, sans-serif"
            fontWeight="900"
            fontSize="42"
          >
            H
          </text>

          {/* Bottom Line: Tagline */}
          {showTagline && (
            <text
              x="190"
              y="115"
              textAnchor="middle"
              fill="#06136B"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="bold"
              fontSize="16.5"
              letterSpacing="0.3"
            >
              Expertise IT qui donne vie à vos idées.
            </text>
          )}
        </g>
      </svg>
    </div>
  );
};
