"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

const tracks = [
  { title: "Low Orbit", style: "Analog pulse", source: "/audio/low-orbit.wav", length: 12 },
  { title: "Glass Current", style: "Breakbeat", source: "/audio/glass-current.wav", length: 12 },
  { title: "Afterimage", style: "Ambient", source: "/audio/afterimage.wav", length: 12 },
];

function timeLabel(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function AudioPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();

  function play(element: HTMLAudioElement) {
    setError("");
    void element.play().catch((reason: unknown) => {
      if (!(reason instanceof DOMException && reason.name === "AbortError")) {
        setError("Playback is unavailable. Please try again.");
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
      setError("");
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
        onError={() => setError("This audio file could not be loaded.")}
      />
      <div className="player-main">
        <motion.div className="cover" data-track={selected} key={track.title} initial={reduceMotion ? false : { opacity: 0.5 }} animate={{ opacity: 1 }} aria-hidden="true"><div /></motion.div>
        <div className="player-detail">
          <p className="eyebrow">Now selected</p>
          <h3>{track.title}</h3>
          <div className="timeline">
            <span>{timeLabel(elapsed)}</span>
            <input aria-label="Seek through track" aria-valuetext={timeLabel(elapsed)} type="range" min={0} max={track.length} step={0.05} value={elapsed} onChange={(event) => {
              const seconds = Number(event.currentTarget.value);
              if (audio.current?.readyState) {
                audio.current.currentTime = seconds;
                setElapsed(seconds);
              }
            }} />
            <span>{timeLabel(track.length)}</span>
          </div>
          <div className="transport">
            <button type="button" aria-label="Previous track" onClick={() => select(selected - 1, playing)}>⏮</button>
            <button type="button" className="play" aria-label={playing ? "Pause" : "Play"} onClick={() => {
              const element = audio.current;
              if (!element) return;
              if (element.paused) play(element);
              else element.pause();
            }}>{playing ? "Ⅱ" : "▶"}</button>
            <button type="button" aria-label="Next track" onClick={() => select(selected + 1, playing)}>⏭</button>
          </div>
        </div>
      </div>
      <ol className="tracks" aria-label="Studio tracks">
        {tracks.map((item, index) => <li key={item.source}><button type="button" aria-current={index === selected ? "true" : undefined} onClick={() => select(index, true)}>
          <span className="track-index" aria-hidden="true">{selected === index && playing ? "▂▅" : String(index + 1).padStart(2, "0")}</span>
          <span>{item.title}<small>{item.style}</small></span><span>{timeLabel(item.length)}</span>
        </button></li>)}
      </ol>
      {error && <p className="player-error" role="status">{error}</p>}
    </div>
  );
}
