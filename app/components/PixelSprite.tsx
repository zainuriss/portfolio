import type { CSSProperties } from 'react';

interface PixelSpriteProps {
  rows: string[];
  color: string;
  px?: number;
  className?: string;
  style?: CSSProperties;
}

export function PixelSprite({ rows, color, px = 4, className = '', style }: PixelSpriteProps) {
  const cols = rows[0].length;
  return (
    <div
      className={`grid ${className}`.trim()}
      style={{
        gridTemplateColumns: `repeat(${cols}, ${px}px)`,
        imageRendering: 'pixelated',
        lineHeight: 0,
        ...style,
      }}
      aria-hidden="true"
    >
      {rows.flatMap((row, r) =>
        [...row].map((char, c) => (
          <span
            key={`${r}-${c}`}
            style={{
              width: `${px}px`,
              height: `${px}px`,
              background: char === '1' ? color : 'transparent',
            }}
          />
        ))
      )}
    </div>
  );
}