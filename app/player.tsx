"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "./language";

const tracks = [
  { title: "Low Orbit", source: "/audio/low-orbit.wav", length: 12 },
  { title: "Glass Current", source: "/audio/glass-current.wav", length: 12 },
  { title: "Afterimage", source: "/audio/afterimage.wav", length: 12 },
];
const playerCopy = {
  en: { styles: ["Analog pulse", "Breakbeat", "Ambient"], selected: "Now selected", seek: "Seek through track", previous: "Previous track", next: "Next track", play: "Play", pause: "Pause", list: "Studio tracks", playback: "Playback is unavailable. Please try again.", load: "This audio file could not be loaded." },
  id: { styles: ["Denyut analog", "Breakbeat", "Ambient"], selected: "Lagu terpilih", seek: "Geser posisi pemutaran", previous: "Lagu sebelumnya", next: "Lagu berikutnya", play: "Putar", pause: "Jeda", list: "Daftar lagu studio", playback: "Lagu tidak dapat diputar. Silakan coba lagi.", load: "Berkas audio ini tidak dapat dimuat." },
};

function timeLabel(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function AudioPlayer() {
  const { language } = useLanguage();
  const t = playerCopy[language];
  const audio = useRef<HTMLAudioElement>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<"playback" | "load">();
  const reduceMotion = useReducedMotion();

  function play(element: HTMLAudioElement) {
    setError(undefined);
    void element.play().catch((reason: unknown) => {
      if (!(reason instanceof DOMException && reason.name === "AbortError")) {
        setError("playback");
      }
    });
  }

  function select(index: number, autoplay: boolean) {
    const element = audio.current;
    if (!element) return;

    const next = (index + tracks.length) % tracks.length;
    if (next !== selected) {
      element.src = tracks[next].source;
      setSelected(next);
      setElapsed(0);
      setError(undefined);
      setPlaying(false);
    }
    if (autoplay) play(element);
  }

  const track = tracks[selected];

  return (
    <div className="player" data-reveal>
      <audio ref={audio} src={tracks[0].source} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onEnded={() => setPlaying(false)}
        onError={() => setError("load")}
      />
      <div className="player-main">
        <motion.div className="cover" data-track={selected} key={track.title} initial={reduceMotion ? false : { opacity: 0.5 }} animate={{ opacity: 1 }} aria-hidden="true"><div /></motion.div>
        <div className="player-detail">
          <p className="eyebrow">{t.selected}</p>
          <h3>{track.title}</h3>
          <div className="timeline">
            <span>{timeLabel(elapsed)}</span>
            <input aria-label={t.seek} aria-valuetext={timeLabel(elapsed)} type="range" min={0} max={track.length} step={0.05} value={elapsed} onChange={(event) => {
              const seconds = Number(event.currentTarget.value);
              if (audio.current?.readyState) {
                audio.current.currentTime = seconds;
                setElapsed(seconds);
              }
            }} />
            <span>{timeLabel(track.length)}</span>
          </div>
          <div className="transport">
            <button type="button" aria-label={t.previous} onClick={() => select(selected - 1, playing)}>⏮</button>
            <button type="button" className="play" aria-label={playing ? t.pause : t.play} onClick={() => {
              const element = audio.current;
              if (!element) return;
              if (element.paused) play(element);
              else element.pause();
            }}>{playing ? "Ⅱ" : "▶"}</button>
            <button type="button" aria-label={t.next} onClick={() => select(selected + 1, playing)}>⏭</button>
          </div>
        </div>
      </div>
      <ol className="tracks" aria-label={t.list}>
        {tracks.map((item, index) => <li key={item.source}><button type="button" aria-current={index === selected ? "true" : undefined} onClick={() => select(index, true)}>
          <span className="track-index" aria-hidden="true">{selected === index && playing ? "▂▅" : String(index + 1).padStart(2, "0")}</span>
          <span>{item.title}<small>{t.styles[index]}</small></span><span>{timeLabel(item.length)}</span>
        </button></li>)}
      </ol>
      {error && <p className="player-error" role="status">{t[error]}</p>}
    </div>
  );
}
