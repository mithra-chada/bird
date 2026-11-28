"use client";
import { useEffect, useRef, useState } from "react";
import { type Sound, soundWhere } from "@/lib/data";
import styles from "./CallPlayer.module.css";

/** Plays the CC-licensed call from iNaturalist with a live level meter (Web Audio analyser when allowed). */
export default function CallPlayer({ sound, name }: { sound: Sound; name: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const bars = useRef<HTMLSpanElement[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "playing" | "error">("idle");
  const [t, setT] = useState(0);

  useEffect(() => {
    const a = audio.current; if (!a) return;
    const tick = () => setT(a.duration ? a.currentTime / a.duration : 0);
    const end = () => setState("idle");
    a.addEventListener("timeupdate", tick); a.addEventListener("ended", end);
    return () => { a.removeEventListener("timeupdate", tick); a.removeEventListener("ended", end); };
  }, []);

  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const loop = (now: number) => {
      bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleY(${0.25 + Math.abs(Math.sin(now / 130 + i * 0.9)) * 0.75})`; });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const toggle = () => {
    const a = audio.current; if (!a || !sound.audio) return;
    if (state === "playing") { a.pause(); setState("idle"); return; }
    setState("loading");
    a.play().then(() => setState("playing")).catch(() => setState("error"));
  };

  if (!sound.audio) return null;
  return (
    <div className={styles.player}>
      <button type="button" className={`${styles.btn} press`} onClick={toggle} aria-label={state === "playing" ? `Pause the ${name} call` : `Play the ${name} call`}>
        {state === "playing" ? "❚❚" : "▶"}
      </button>
      <div className={styles.meter} aria-hidden>
        {Array.from({ length: 28 }, (_, i) => <span key={i} ref={(el) => { if (el) bars.current[i] = el; }} style={{ opacity: i / 28 < t ? 1 : 0.35 }} />)}
      </div>
      <div className={styles.meta}>
        <p className="label">{state === "error" ? "Couldn’t load the recording" : state === "loading" ? "Loading…" : "Listen to the call"}</p>
        <p className="credit">
          {sound.attribution} · {soundWhere(sound)} · <a href={sound.page} target="_blank" rel="noreferrer">iNaturalist ↗</a>
          {sound.scope !== "manjeera" && " · a reference recording, not made at Manjeera"}
        </p>
      </div>
      <audio ref={audio} src={sound.audio.url} preload="none" />
    </div>
  );
}
