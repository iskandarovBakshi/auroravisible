interface AuroraMarkProps {
  width?: number;
  height?: number;
}

/**
 * The aurora-ribbon brand mark (from the Logo D design): three blurred
 * ribbon layers (violet, pink, green) under a four-point star.
 */
export function AuroraMark({ width = 52, height = 36 }: AuroraMarkProps) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox="0 0 300 200"
      fill="none"
    >
      <defs>
        <filter id="am-blur-l" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="am-blur-m" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <path
        d="M30 150 C 70 120, 110 165, 150 135 S 230 90, 270 120 C 250 150, 210 150, 170 170 S 80 175, 30 150 Z"
        fill="#6B4FE0"
        opacity="0.7"
        filter="url(#am-blur-l)"
      />
      <path
        d="M150 70 C 180 50, 220 60, 260 95 C 240 125, 200 125, 165 110 C 150 100, 140 85, 150 70 Z"
        fill="#FF4FB0"
        opacity="0.9"
        filter="url(#am-blur-l)"
      />
      <path
        d="M35 140 C 75 115, 105 150, 145 125 S 215 100, 265 120 C 240 140, 200 138, 160 150 S 80 160, 35 140 Z"
        fill="#4EE6A5"
        opacity="0.95"
        filter="url(#am-blur-m)"
      />
      <path
        d="M150 50 C 153 72, 158 77, 180 80 C 158 83, 153 88, 150 110 C 147 88, 142 83, 120 80 C 142 77, 147 72, 150 50 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
