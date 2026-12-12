import type { CSSProperties } from 'react';

/** Cast helper untuk CSS custom properties (mis. `--r`) yang tidak ada di CSSProperties. */
export function cssVars(vars: Record<string, string | number>): CSSProperties {
  return vars as unknown as CSSProperties;
}