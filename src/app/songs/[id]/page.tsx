import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Songbook from '@/components/Songbook';
import { songs } from '@/data/songs';
import { songPath, songStaticParams } from '@/lib/song-path.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return songStaticParams(songs); }

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const song = songs.find(item => item.id === id);
  if (!song) return { title: 'Song not found | GuitarStudio', robots: { index: false } };
  const title = `${song.title} · ${song.romanized} | GuitarStudio`;
  const description = `${song.romanized} by ${song.artist}. Guitar chords and transposition on GuitarStudio.`;
  const url = new URL(songPath(song.id), 'https://guitarstudio.vikumwarnakula.com').href;
  // Existing sheets do not yet have documented publishing rights. Avoid asking
  // search engines to index individual sheets until rights review is complete.
  return { title, description, alternates: { canonical: url }, robots: { index: false, follow: true }, openGraph: { title, description, url, type: 'website' } };
}

export default async function SongPage({ params }: Props) {
  const { id } = await params;
  if (!songs.some(song => song.id === id)) notFound();
  return <Songbook initialSongId={id} />;
}
