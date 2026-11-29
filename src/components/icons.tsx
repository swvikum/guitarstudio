import type { SVGProps } from 'react';
type Props = SVGProps<SVGSVGElement> & { size?: number };
function icon(paths: string[]) {
  return function Icon({ size = 24, ...props }: Props) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths.map((d, i) => <path key={i} d={d}/>)}</svg>;
  };
}
export const ArrowDown = icon(['M12 4v16m-7-7 7 7 7-7']);
export const ArrowUp = icon(['M12 20V4m-7 7 7-7 7 7']);
export const ArrowLeft = icon(['M20 12H4m7-7-7 7 7 7']);
export const ArrowRight = icon(['M4 12h16m-7-7 7 7-7 7']);
export const Bookmark = icon(['M6 4h12v17l-6-4-6 4V4Z']);
export const Check = icon(['m5 12 4 4L19 6']);
export const ChevronDown = icon(['m6 9 6 6 6-6']);
export const CircleHelp = icon(['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z', 'M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01']);
export const Guitar = icon(['m14 9 5-6 2 2-6 5', 'M13 8c-3-2-5 0-4 3-4-1-7 1-7 5s4 7 8 5 3-5 2-7c3 0 4-3 1-6Z', 'M9 15h.01', 'm6 18 3-3 8-9']);
export const Heart = icon(['M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-4 4 1 9 8 15 7-6 12-11 8-15Z']);
export const ListMusic = icon(['M3 5h12M3 10h9M3 15h6M17 17V8l5-1v9', 'M17 17c0 3-5 4-5 1s5-4 5-1Zm5-1c0 3-5 4-5 1s5-4 5-1Z']);
export const Maximize2 = icon(['M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7']);
export const Minimize2 = icon(['M21 9h-6V3M3 15h6v6M15 9l7-7M9 15l-7 7']);
export const Minus = icon(['M5 12h14']);
export const Moon = icon(['M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z']);
export const Music2 = icon(['M9 17V5l11-2v12M9 8l11-2', 'M9 17c0 4-7 5-7 1s7-5 7-1Zm11-2c0 4-7 5-7 1s7-5 7-1Z']);
export const Pause = icon(['M7 5h3v14H7V5Zm7 0h3v14h-3V5Z']);
export const Play = icon(['m7 4 14 8-14 8V4Z']);
export const Plus = icon(['M12 5v14M5 12h14']);
export const RotateCcw = icon(['M3 10a9 9 0 1 1 1 8M3 4v6h6']);
export const Search = icon(['M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z', 'm15 15 6 6']);
export const Settings2 = icon(['M4 7h7m5 0h4M4 17h3m5 0h8', 'M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z']);
export const SlidersHorizontal = Settings2;
export const Sun = icon(['M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5']);
export const Trash2 = icon(['M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7']);
export const X = icon(['m6 6 12 12M6 18 18 6']);

export const Share2 = icon(['M12 16V3m-5 5 5-5 5 5', 'M5 14v6h14v-6']);
