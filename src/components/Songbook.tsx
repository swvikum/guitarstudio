'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { songPath } from '@/lib/song-path.mjs';
import { watchDisplayAwake, type DisplayAwakeState } from '@/lib/display-awake.mjs';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bookmark, Check, ChevronDown, CircleHelp, Guitar, Heart, ListMusic, Maximize2, Minimize2, Minus, Moon, Music2, Pause, Play, Plus, RotateCcw, Search, Share2, Settings2, SlidersHorizontal, Sun, Trash2, X } from '@/components/icons';
import { songs, type Song } from '@/data/songs';
import { parseLine, transposeChord } from '@/lib/music.mjs';

type Tab = 'library' | 'saved' | 'sets';
type Settings = { offset: number; speed: number; font: number; chordsOnly: boolean };
const defaults: Settings = { offset: 0, speed: 8, font: 19, chordsOnly: false };
const categories = ['All songs', 'Baila', 'Nonstop', 'Slow', 'Acoustic', 'English', 'Hindi', 'Christmas Carols', 'Others'] as const;
const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const knownIds = new Set(songs.map(s => s.id));
const clamp = (v: unknown, low: number, high: number, fallback: number) => typeof v === 'number' && Number.isFinite(v) ? Math.max(low, Math.min(high, v)) : fallback;

function GuitarArt() {
  return <svg className="guitar-art" viewBox="0 0 320 240" fill="none" aria-hidden="true">
    <circle cx="170" cy="125" r="94" stroke="currentColor" strokeOpacity=".13" />
    <circle cx="170" cy="125" r="117" stroke="currentColor" strokeOpacity=".09" />
    <g transform="rotate(32 170 125)">
      <path d="M157 112C131 88 110 110 118 132C123 146 108 150 111 173C115 209 176 221 193 185C203 163 184 151 185 137C188 112 175 101 157 112Z" fill="#dca475" stroke="#f6cf9b" strokeWidth="2"/>
      <path d="M164 135L164 38L179 38L176 139" fill="#b77852" stroke="#efbd85" strokeWidth="2"/>
      <path d="M163 40L162 15Q172 9 182 15L180 40Z" fill="#dbab78"/>
      <circle cx="167" cy="152" r="13" fill="#173f35" stroke="#f1c38f" strokeWidth="3"/>
      <path d="M149 185L175 190" stroke="#70452e" strokeWidth="7"/>
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${168 + i * 2} 19L${157 + i * 3} 187`} stroke="#f8e5c8" strokeWidth=".6"/>)}
      {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M164 ${50 + i * 11}L178 ${50 + i * 11}`} stroke="#f8e5c8" strokeOpacity=".7"/>)}
    </g>
    <path d="M65 89V70L80 66V84M65 89C65 94 55 96 55 91S65 85 65 89ZM80 84C80 89 70 91 70 86S80 80 80 84Z" stroke="#d9cda6" strokeWidth="2"/>
    <path d="M254 164V145L266 141M254 164C254 169 244 171 244 166S254 160 254 164Z" stroke="#d9cda6" strokeWidth="2"/>
    <path d="M235 60L239 51L242 60L251 64L242 67L239 76L235 67L226 64Z" fill="#c8ce99"/>
  </svg>;
}

export default function Songbook({ initialSongId }: { initialSongId?: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('library');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All songs');
  const [songId, setSongId] = useState(initialSongId ?? songs[0].id);
  const [saved, setSaved] = useState<string[]>([]);
  const [setlist, setSetlist] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<Record<string, Settings>>({});
  const [ready, setReady] = useState(false);
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [keepDisplayOn, setKeepDisplayOn] = useState(false);
  const [wakeState, setWakeState] = useState<DisplayAwakeState>('idle');
  const [countdown, setCountdown] = useState(0);
  const [options, setOptions] = useState(false);
  const [help, setHelp] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState('');
  const [storageError, setStorageError] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const helpDialog = useRef<HTMLDivElement>(null);
  const song = songs.find(s => s.id === songId) ?? songs[0];
  const setting = preferences[song.id] ?? defaults;
  const currentKey = transposeChord(song.key, setting.offset);
  const preferFlats = ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Dm', 'Gm', 'Cm', 'Fm', 'Bbm'].includes(currentKey);
  const displayChord = (chord: string) => transposeChord(chord, setting.offset, preferFlats);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('lanka-chords-v1') ?? '{}');
      const validList = (value: unknown) => Array.isArray(value) ? [...new Set(value.filter((v): v is string => typeof v === 'string' && knownIds.has(v)))] : [];
      setSaved(validList(raw.saved)); setSetlist(validList(raw.setlist)); setDark(typeof raw.dark === 'boolean' ? raw.dark : true);
      const clean: Record<string, Settings> = {};
      if (raw.preferences && typeof raw.preferences === 'object') for (const [id, value] of Object.entries(raw.preferences)) {
        if (!knownIds.has(id) || !value || typeof value !== 'object') continue;
        const v = value as Partial<Settings>;
        clean[id] = { offset: Math.round(clamp(v.offset, -11, 11, 0)), speed: clamp(v.speed, 4, 70, defaults.speed), font: clamp(v.font, 12, 32, 19), chordsOnly: v.chordsOnly === true };
      }
      setPreferences(clean);
      setKeepDisplayOn(raw.keepDisplayOn === true);
    } catch { /* Keep defaults when storage is unavailable or invalid. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem('lanka-chords-v1', JSON.stringify({ saved, setlist, preferences, dark, keepDisplayOn })); }
    catch { setStorageError(true); }
  }, [saved, setlist, preferences, dark, keepDisplayOn, ready]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    if (!help) return;
    const trigger = document.activeElement as HTMLElement | null;
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const buttons = helpDialog.current?.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex="0"]');
      if (!buttons?.length) return;
      const first = buttons[0], last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', trapFocus);
    return () => { window.removeEventListener('keydown', trapFocus); trigger?.focus(); };
  }, [help]);
  useEffect(() => {
    if (!countdown) return;
    const t = setTimeout(() => { if (countdown === 1) { setCountdown(0); setPlaying(true); } else setCountdown(countdown - 1); }, 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const pause = useCallback(() => { setPlaying(false); setCountdown(0); }, []);
  useEffect(() => {
    const onVisibility = () => { if (document.hidden) pause(); };
    const onResize = () => { if (window.innerWidth < 900 && !mobileOpen && !focus) pause(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('resize', onResize); };
  }, [pause, mobileOpen, focus]);
  useEffect(() => {
    if (!playing) return;
    let frame = 0, previous = 0, position = sheet.current?.scrollTop ?? 0;
    const tick = (time: number) => {
      const el = sheet.current;
      if (!el) return;
      if (previous) position += Math.min(time - previous, 100) / 1000 * setting.speed;
      previous = time;
      el.scrollTop = position;
      if (el.scrollHeight - el.clientHeight - el.scrollTop < 1) { setPlaying(false); setToast('End of song. Ready for the next one?'); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, setting.speed]);
  const wantsAwake = keepDisplayOn || playing || countdown > 0;
  const playerOpen = mobileOpen || focus;
  useEffect(() => {
    if (!wantsAwake) {
      setWakeState('idle');
      return;
    }
    const desktop = window.matchMedia('(min-width: 900px)');
    return watchDisplayAwake({
      request: navigator.wakeLock ? () => navigator.wakeLock.request('screen') : undefined,
      isVisible: () => !document.hidden && (playerOpen || desktop.matches),
      subscribe(sync) {
        document.addEventListener('visibilitychange', sync);
        desktop.addEventListener('change', sync);
        return () => {
          document.removeEventListener('visibilitychange', sync);
          desktop.removeEventListener('change', sync);
        };
      },
      onState: setWakeState,
    });
  }, [wantsAwake, playerOpen]);
  useEffect(() => {
    if (!mobileOpen && !focus && !help) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = old; };
  }, [mobileOpen, focus, help]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setHelp(false); setOptions(false); setFocus(false); setMobileOpen(false); pause(); } };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [pause]);

  useEffect(() => {
    // Route changes include direct loads and browser back/forward navigation.
    pause(); setFocus(false); setOptions(false); setProgress(0);
    if (initialSongId && knownIds.has(initialSongId)) {
      setSongId(initialSongId);
      setMobileOpen(window.innerWidth < 900);
    } else {
      setMobileOpen(false);
    }
    if (sheet.current) sheet.current.scrollTop = 0;
  }, [initialSongId, pause]);

  const shareSong = async () => {
    const url = new URL(songPath(song.id), window.location.origin).href;
    if (navigator.share) {
      try { await navigator.share({ title: song.title, url }); return; }
      catch (error) { if (error instanceof DOMException && error.name === 'AbortError') return; }
    }
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      setToast('Song link copied');
    } catch {
      window.prompt('Copy this song link:', url);
    }
  };

  const changeSetting = (patch: Partial<Settings>) => setPreferences(prev => ({ ...prev, [song.id]: { ...(prev[song.id] ?? defaults), ...patch } }));
  const openSong = (s: Song) => {
    pause(); setSongId(s.id); setMobileOpen(window.innerWidth < 900); setOptions(false); setProgress(0);
    if (sheet.current) sheet.current.scrollTop = 0;
    router.push(songPath(s.id));
  };
  const toggleSaved = (id: string) => { setSaved(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); };
  const addToSet = (id: string) => {
    if (setlist.includes(id)) { setToast('Already in your non-stop set'); return; }
    setSetlist(prev => [...prev, id]); setToast('Added to your non-stop set');
  };
  const moveInSet = (index: number, delta: number) => setSetlist(prev => {
    const next = [...prev], other = index + delta;
    if (other < 0 || other >= next.length) return prev;
    [next[index], next[other]] = [next[other], next[index]]; return next;
  });
  const togglePlay = () => {
    if (playing || countdown) { pause(); return; }
    const el = sheet.current;
    if (el && el.scrollHeight - el.clientHeight - el.scrollTop < 2) el.scrollTop = 0;
    setCountdown(3);
  };
  const filtered = songs.filter(s => (tab !== 'saved' || saved.includes(s.id)) && (category === 'All songs' || s.category === category) && `${s.title} ${s.romanized} ${s.artist}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const setIndex = setlist.indexOf(song.id);
  const nextSong = setIndex >= 0 && setIndex < setlist.length - 1 ? songs.find(s => s.id === setlist[setIndex + 1]) : undefined;
  const uniqueChords = [...new Set(song.sections.flatMap(s => s.lines.flatMap(l => parseLine(l).map(p => p.chord).filter(Boolean))))];

  return <div className={`app ${focus ? 'is-focused' : ''}`}>
    <header className="site-header">
      <a className="brand" href="/" aria-label="GuitarStudio home"><span className="brand-mark"><Guitar size={23}/></span><span>guitar<span className="brand-light">studio</span><span className="brand-dot">.</span></span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <button className={tab === 'library' ? 'active' : ''} onClick={() => setTab('library')}><Music2 size={17}/> Song library</button>
        <button className={tab === 'saved' ? 'active' : ''} onClick={() => setTab('saved')}><Bookmark size={17}/> Saved songs {saved.length > 0 && <span className="nav-count">{saved.length}</span>}</button>
        <button className={tab === 'sets' ? 'active' : ''} onClick={() => setTab('sets')}><ListMusic size={18}/> My sets {setlist.length > 0 && <span className="nav-count">{setlist.length}</span>}</button>
      </nav>
      <div className="header-actions"><button className="icon-button" title={dark ? 'Use light theme' : 'Use dark theme'} aria-label={dark ? 'Use light theme' : 'Use dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button><button className="icon-button help-button" title="How it works" aria-label="How it works" onClick={() => setHelp(true)}><CircleHelp size={19}/></button><span className="header-note">Less scrolling. More playing.</span></div>
    </header>

    <main className="workspace">
      <section className="library-pane" aria-label="Song library">
        <div className="hero"><div className="hero-copy"><span className="eyebrow"><span/> YOUR NEXT JAM STARTS HERE</span><h1>Good songs.<br/><em>Great company.</em></h1><p>A few chords. A familiar tune.<br/>Find your rhythm, wherever you are.</p><span className="hero-foot"><Guitar size={14}/> Made for the way you play</span></div><GuitarArt/></div>
        <div className="library-heading"><div><h2>{tab === 'sets' ? 'Your non-stop set' : tab === 'saved' ? 'Your saved songs' : 'Find your next song'}</h2><p>{tab === 'sets' ? 'Your songs, in the order you want to play.' : tab === 'saved' ? 'The ones you keep coming back to.' : 'Sinhala favourites, one chord at a time.'}</p></div><span className="collection-count">{tab === 'sets' ? setlist.length : tab === 'saved' ? saved.length : songs.length} songs</span></div>
        {tab !== 'sets' ? <>
          <div className="search-box"><Search size={19}/><input aria-label="Search songs or artists" placeholder="Search songs, artists, or සිංහල..." value={query} onChange={e => setQuery(e.target.value)}/>{query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15}/></button>}</div>
          <div className="category-list" aria-label="Filter by category">{categories.map(c => <button key={c} aria-pressed={category === c} className={category === c ? 'selected' : ''} onClick={() => setCategory(c)}>{c === 'Baila' && <Music2 size={13}/>} {c}</button>)}</div>
          <div className="list-label"><span>{query ? `${filtered.length} matching songs` : category === 'All songs' ? 'THE SONGBOOK' : `${category.toUpperCase()} SONGS`}</span><span>KEY</span></div>
          <div className="song-list">{filtered.map(s => <div key={s.id} className={`song-row ${song.id === s.id ? 'current' : ''}`}>
            <Link className="song-open" href={songPath(s.id)} onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) { event.preventDefault(); openSong(s); } }} aria-label={`Open ${s.romanized}`}><span className={`song-art ${s.color}`}>{song.id === s.id ? <span className="sound-bars"><i/><i/><i/><i/></span> : <Music2 size={20}/>}</span><span className="song-label"><strong lang={s.language ?? 'si'}>{s.title}</strong><span>{s.romanized} <i>·</i> {s.category}</span></span><span className="song-key">{s.key}</span></Link>
            <button className={`icon-button save-row ${saved.includes(s.id) ? 'is-saved' : ''}`} title={saved.includes(s.id) ? 'Unsave song' : 'Save song'} aria-label={`${saved.includes(s.id) ? 'Unsave' : 'Save'} ${s.romanized}`} aria-pressed={saved.includes(s.id)} onClick={() => toggleSaved(s.id)}><Bookmark size={18} fill={saved.includes(s.id) ? 'currentColor' : 'none'}/></button>
          </div>)}</div>
          {filtered.length === 0 && <div className="empty-state"><Search size={28}/><h3>{tab === 'saved' && !saved.length ? 'Keep your favourites close' : 'No songs found'}</h3><p>{tab === 'saved' && !saved.length ? 'Tap the bookmark beside a song to save it here.' : category === 'Nonstop' && !query ? 'No nonstop songs have been added yet.' : 'Try another title or category.'}</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All songs'); if (!saved.length) setTab('library'); }}>Browse all songs <ArrowRight size={15}/></button></div>}
        </> : <>
          <div className="set-intro"><ListMusic size={22}/><div><strong>My non-stop set</strong><span>{setlist.length ? 'Reorder below, then start with the first song.' : 'Add songs from the player to get started.'}</span></div>{setlist.length > 0 && <button className="small-primary" onClick={() => openSong(songs.find(s => s.id === setlist[0])!)}><Play size={14} fill="currentColor"/> Play set</button>}</div>
          {setlist.map((id, index) => { const s = songs.find(item => item.id === id)!; return <div className="set-row" key={id}><span className="set-number">{String(index + 1).padStart(2, '0')}</span><button className="set-song" onClick={() => openSong(s)}><strong lang={s.language ?? 'si'}>{s.title}</strong><span>{s.romanized} · {s.key}</span></button><div className="set-row-actions"><button className="icon-button" disabled={index === 0} aria-label={`Move ${s.romanized} up`} onClick={() => moveInSet(index, -1)}><ArrowUp size={15}/></button><button className="icon-button" disabled={index === setlist.length - 1} aria-label={`Move ${s.romanized} down`} onClick={() => moveInSet(index, 1)}><ArrowDown size={15}/></button><button className="icon-button" aria-label={`Remove ${s.romanized} from set`} onClick={() => setSetlist(prev => prev.filter(x => x !== id))}><Trash2 size={15}/></button></div></div>; })}
          <button className="add-songs-button" onClick={() => setTab('library')}><Plus size={17}/> Add songs to your set</button>
          <p className="set-explainer">Each song keeps its own key and scroll speed. Use “Next in set” when you’re ready to move on.</p>
        </>}
        {storageError && <p className="storage-note" role="status">Device storage is unavailable. Your changes last for this session.</p>}
        <footer className="library-footer"><span>Made for music, not distractions.</span><span>With <Heart size={11}/> from Sri Lanka</span></footer>
      </section>

      <section className={`player-pane ${mobileOpen ? 'mobile-open' : ''}`} aria-label={`${song.romanized} chord player`}>
        <div className="player-topline"><button className="back-button" onClick={() => { setMobileOpen(false); setFocus(false); pause(); router.push('/'); }}><ArrowLeft size={18}/><span>Song library</span></button><span className="player-label"><span className="live-dot"/> THE PLAYING ROOM</span><div className="player-top-actions"><button className="icon-button" type="button" aria-label={`Share ${song.romanized}`} title="Share song" onClick={() => void shareSong()}><Share2 size={18}/></button><button className={`icon-button ${saved.includes(song.id) ? 'is-saved' : ''}`} aria-label={saved.includes(song.id) ? 'Unsave current song' : 'Save current song'} title="Save song" aria-pressed={saved.includes(song.id)} onClick={() => toggleSaved(song.id)}><Bookmark size={18} fill={saved.includes(song.id) ? 'currentColor' : 'none'}/></button><button className="icon-button desktop-focus-toggle" aria-label={focus ? 'Exit focus mode' : 'Enter focus mode'} title={focus ? 'Exit focus mode' : 'Focus mode'} onClick={() => setFocus(!focus)}>{focus ? <Minimize2 size={18}/> : <Maximize2 size={18}/>}</button></div></div>
        <div className="song-heading"><div className="song-title-row"><span className="song-category">{song.category}</span>{song.artist.includes('Original demo') && <span className="original-label">ORIGINAL DEMO</span>}</div><h2 lang={song.language ?? 'si'}>{song.title}</h2><p>{song.romanized} <span>·</span> {song.artist}</p><div className="song-meta"><span><Music2 size={14}/> Beat: {song.beat ?? 'not verified'}</span>{song.capo != null && <span>Capo fret {song.capo}</span>}{song.bpm != null && <span>{song.bpm} BPM</span>}{song.duration && <span>{song.duration}</span>}<button onClick={() => addToSet(song.id)}>{setlist.includes(song.id) ? <Check size={14}/> : <Plus size={14}/>} {setlist.includes(song.id) ? 'In your set' : 'Add to set'}</button></div></div>
        <div className="reading-toolbar"><div className="transpose-controls"><span className="control-label">KEY</span><button className="icon-button" aria-label="Transpose down one semitone" onClick={() => changeSetting({ offset: setting.offset <= -11 ? 0 : setting.offset - 1 })}><Minus size={16}/></button><label className="key-select"><span className="sr-only">Choose song key</span><select value={currentKey} onChange={e => { const target = keys.indexOf(e.target.value.replace(/m$/, '')); const original = keys.indexOf(song.key.replace(/m$/, '')); changeSetting({ offset: (target - original + 12) % 12 }); }}>{keys.map(k => <option key={k} value={k + (song.key.endsWith('m') ? 'm' : '')}>{k}{song.key.endsWith('m') ? 'm' : ''}</option>)}</select><ChevronDown size={12}/></label><button className="icon-button" aria-label="Transpose up one semitone" onClick={() => changeSetting({ offset: setting.offset >= 11 ? 0 : setting.offset + 1 })}><Plus size={16}/></button><button className="icon-button reset-key" title={`Reset to original key ${song.key}`} aria-label={`Reset to original key ${song.key}`} disabled={setting.offset === 0} onClick={() => changeSetting({ offset: 0 })}><RotateCcw size={13}/></button></div><div className="reading-actions"><button className={`text-toggle ${setting.chordsOnly ? 'on' : ''}`} aria-pressed={setting.chordsOnly} onClick={() => { pause(); changeSetting({ chordsOnly: !setting.chordsOnly }); }}>Chords only</button><button className={`icon-button ${options ? 'on' : ''}`} aria-label="Reading settings" aria-expanded={options} onClick={() => setOptions(!options)}><SlidersHorizontal size={17}/></button></div></div>
        {options && <div className="reading-options"><div><label htmlFor="font-size">Text size <strong>{setting.font}px</strong></label><div className="font-size-controls"><button type="button" aria-label="Decrease text size by half a pixel" disabled={setting.font <= 12} onClick={() => { pause(); changeSetting({ font: Math.max(12, setting.font - 0.5) }); }}><Minus size={16}/></button><input id="font-size" type="range" min="12" max="32" step="0.5" value={setting.font} onChange={e => { pause(); changeSetting({ font: Number(e.target.value) }); }}/><button type="button" aria-label="Increase text size by half a pixel" disabled={setting.font >= 32} onClick={() => { pause(); changeSetting({ font: Math.min(32, setting.font + 0.5) }); }}><Plus size={16}/></button></div></div><label className="section-jump">Jump to section<select defaultValue="" onChange={e => { pause(); const target = sheet.current?.querySelector(`[data-section="${e.target.value}"]`) as HTMLElement | null; if (target && sheet.current) sheet.current.scrollTop = target.offsetTop - sheet.current.offsetTop - 16; e.target.value = ''; }}><option value="" disabled>Choose section</option>{song.sections.map((s, i) => <option key={i} value={i}>{s.name}</option>)}</select></label></div>}
        <div className="sheet-progress" role="progressbar" aria-label="Song scroll progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }}/></div>
        <div className={`chord-sheet ${setting.chordsOnly ? 'only-chords' : ''}`} ref={sheet} style={{ '--sheet-font': `${setting.font}px` } as React.CSSProperties} tabIndex={0} aria-label="Scrollable chord sheet; press Space to start or pause" onWheel={pause} onTouchStart={pause} onPointerDown={pause} onKeyDown={e => { if (e.code === 'Space') { e.preventDefault(); togglePlay(); } else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) pause(); }} onScroll={e => { const el = e.currentTarget; const total = el.scrollHeight - el.clientHeight; setProgress(total > 0 ? el.scrollTop / total * 100 : 100); }}>
          <button className="mobile-focus-toggle" type="button" aria-label={focus ? 'Exit full screen' : 'Expand song to full screen'} title={focus ? 'Exit full screen' : 'Full screen'} aria-pressed={focus} onClick={() => { setOptions(false); setFocus(!focus); }}>{focus ? <Minimize2 size={19}/> : <Maximize2 size={19}/>}</button>
          <div className="sheet-inner"><div className="sheet-hint"><span>{song.capo != null ? 'Original chord shapes' : 'Original key'}: {song.key}{setting.offset !== 0 && ` · ${song.capo != null ? 'Shapes in' : 'Playing in'} ${displayChord(song.key)}`}</span><span>LET’S PLAY <Guitar size={12}/></span></div>
          {song.sections.map((section, i) => <section className={section.kind === 'tab' ? 'song-section guitar-tab' : 'song-section'} data-section={i} key={`${song.id}-${i}`}><h3><span>{section.name}</span><i/></h3><div className="section-lines">{section.lines.map((line, j) => <div key={j} className="chord-line" lang={song.language ?? 'si'}>{parseLine(line).map((part, k) => <span className="chord-fragment" key={k}>{part.chord && <span className="chord" lang="en">{displayChord(part.chord)}</span>}{(!setting.chordsOnly || section.kind === 'tab') && <span className="lyric">{part.text || '\u00a0'}</span>}</span>)}</div>)}</div></section>)}
          <div className="song-end"><Guitar size={22}/><span>A good place to start again.</span>{nextSong ? <button className="small-primary" onClick={() => openSong(nextSong)}>Next: {nextSong.romanized}<ArrowRight size={14}/></button> : <button className="text-button" onClick={() => { pause(); if (sheet.current) sheet.current.scrollTop = 0; }}>Back to the top <ArrowUp size={14}/></button>}</div></div>
        </div>
        <div className="playback-bar"><div className="playback-main"><button className={`play-button ${playing || countdown ? 'running' : ''}`} onClick={togglePlay} aria-label={playing || countdown ? 'Pause auto-scroll' : 'Start auto-scroll with three-second countdown'}>{countdown ? <span>{countdown}</span> : playing ? <Pause size={19} fill="currentColor"/> : <Play size={19} fill="currentColor"/>}<span>{countdown ? 'Get ready…' : playing ? 'Pause scroll' : 'Auto-scroll'}</span></button><div className="speed-control"><label htmlFor="scroll-speed">Scroll speed <strong>{setting.speed} <span>px/s</span></strong></label><input id="scroll-speed" type="range" min="4" max="70" step="1" value={setting.speed} onChange={e => changeSetting({ speed: Number(e.target.value) })}/></div><button className="icon-button restart-scroll" title="Back to top" aria-label="Stop scrolling and return to top" onClick={() => { pause(); if (sheet.current) sheet.current.scrollTop = 0; }}><RotateCcw size={17}/></button></div><div className="display-awake-row"><button className="display-awake-button" type="button" aria-pressed={keepDisplayOn} onClick={() => setKeepDisplayOn(on => !on)}><Sun size={15}/> Keep display on</button>{keepDisplayOn && <span role="status">{wakeState === 'active' ? 'On' : wakeState === 'pending' ? 'Turning on…' : wakeState === 'unavailable' ? 'Unavailable on this device right now' : 'Paused'}</span>}</div><div className="playback-foot"><span><span className={`status-dot ${playing ? 'playing' : ''}`}/>{playing ? 'Hands free. Find your rhythm.' : countdown ? 'Starting in a moment. Get comfortable.' : 'Tap play. Keep your hands on the guitar.'}</span>{nextSong ? <button onClick={() => openSong(nextSong)}>Next in set <ArrowRight size={12}/></button> : <span className="space-hint"><kbd>space</kbd> to play / pause</span>}</div></div>
      </section>
    </main>
    {toast && <div className="toast" role="status"><Check size={16}/>{toast}</div>}
    {help && <div className="modal-backdrop" onClick={() => setHelp(false)}><div ref={helpDialog} className="help-dialog" role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={e => e.stopPropagation()}><button className="icon-button modal-close" autoFocus aria-label="Close help" onClick={() => setHelp(false)}><X size={20}/></button><span className="brand-mark"><Guitar size={25}/></span><h2 id="help-title">A little less tapping.<br/>A little more playing.</h2><p>Choose a song, find a comfortable key, and let the chords come to you.</p><div className="help-item"><Play size={20}/><div><strong>Play hands free</strong><p>Auto-scroll starts after 3 seconds. Adjust the speed to your playing. Touch the sheet to pause. The screen stays awake while scrolling when your browser supports it.</p></div></div><div className="help-item"><Settings2 size={20}/><div><strong>Make it yours</strong><p>Change the key, text size, or switch to chords only. Your settings and saved songs stay on this device.</p></div></div><div className="help-item"><ListMusic size={20}/><div><strong>Keep the music going</strong><p>Add songs to your set, arrange the order, and use “Next in set” between songs.</p></div></div><p className="help-demo">Auto-scroll follows your selected speed, rather than listening to your performance.</p><button className="small-primary" onClick={() => setHelp(false)}>Let’s play <ArrowRight size={15}/></button></div></div>}
  </div>;
}
