import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'GuitarStudio — Find your next song',
  description: 'A simple guitar songbook. Find your rhythm with transposable chords, hands-free scrolling, and your own non-stop sets.',
  applicationName: 'GuitarStudio',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f7f8f3' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
