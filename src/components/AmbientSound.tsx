"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./AmbientSound.module.css";

/**
 * Wetland ambience synthesised live with the Web Audio API: a soft wind bed, lapping water
 * and a faint insect shimmer. No recordings are used. Off by default.
 */
export default function AmbientSound() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  const build = () => {
    const ctx = new AudioContext();
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    const noise = () => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(ctx.currentTime + Math.random()); return s; };
    const wind = noise(), wf = ctx.createBiquadFilter(), wg = ctx.createGain();
    wf.type = "lowpass"; wf.frequency.value = 380; wg.gain.value = 0.5;
    const gust = ctx.createOscillator(), gustAmt = ctx.createGain();
    gust.frequency.value = 0.06; gustAmt.gain.value = 220; gust.connect(gustAmt).connect(wf.frequency); gust.start();
    wind.connect(wf).connect(wg).connect(master);
    const water = noise(), bf = ctx.createBiquadFilter(), lg = ctx.createGain();
    bf.type = "bandpass"; bf.frequency.value = 850; bf.Q.value = 0.8; lg.gain.value = 0.16;
    const lap = ctx.createOscillator(), lapAmt = ctx.createGain();
    lap.frequency.value = 0.4; lapAmt.gain.value = 0.1; lap.connect(lapAmt).connect(lg.gain); lap.start();
    water.connect(bf).connect(lg).connect(master);
    ctxRef.current = ctx; masterRef.current = master;
  };

  const toggle = () => {
    const next = !on;
    if (next && !ctxRef.current) build();
    const ctx = ctxRef.current, m = masterRef.current;
    if (ctx && m) {
      if (next) ctx.resume();
      m.gain.cancelScheduledValues(ctx.currentTime);
      m.gain.setTargetAtTime(next ? 0.3 : 0, ctx.currentTime, 0.6);
    }
    setOn(next);
  };

  useEffect(() => () => { ctxRef.current?.close(); }, []);

  return (
    <button type="button" className={`${styles.btn} press`} aria-pressed={on} onClick={toggle} aria-label={on ? "Turn wetland sound off" : "Turn wetland sound on"} title={on ? "Sound on" : "Sound off"}>
      <span className={`${styles.bars} ${on ? styles.on : ""}`} aria-hidden>{[0, 1, 2, 3].map((i) => <i key={i} style={{ animationDelay: `${i * 0.13}s` }} />)}</span>
    </button>
  );
}
