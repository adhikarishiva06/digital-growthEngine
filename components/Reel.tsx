"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Props = { src: string; poster: string; label: string; href?: string };

// Silent Reel that plays while it is on screen. Click to pause or play. With href, a click opens that page and only the corner button pauses.
export default function Reel({ src, poster, label, href }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stoppedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) stoppedByVisitor.current = true;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stoppedByVisitor.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  function toggle() {
    const el = video.current;
    if (!el) return;
    stoppedByVisitor.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  const Icon = playing ? Pause : Play;
  const action = `${playing ? "Pause" : "Play"} Reel: ${label}`;
  const film = <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="block aspect-[9/16] w-full object-cover" />;
  const dot = "absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white";

  if (href) return (
    <div className="relative">
      {film}
      <Link href={href} aria-label={`See the work behind the Reel: ${label}`} className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600" />
      <button type="button" onClick={toggle} aria-label={action} className={`${dot} cursor-pointer focus-visible:outline-2 focus-visible:outline-white`}><Icon className="h-4 w-4" fill="currentColor" /></button>
    </div>
  );

  return (
    <button type="button" onClick={toggle} aria-label={action} className="relative block w-full cursor-pointer overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600">
      {film}
      <span aria-hidden="true" className={dot}><Icon className="h-4 w-4" fill="currentColor" /></span>
    </button>
  );
}
