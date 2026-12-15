"use client";

import { useState, useEffect } from "react";
import { Pause, Play, SkipForward } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useEffectsEnabled } from "./use-effects-enabled";
import styles from "./showcase.module.css";

export function DemoIntroduction({ lecture }: { lecture: boolean }) {
  const captions = lecture
    ? ["Start with a short lecture.", "Turn the main ideas into recall cards.", "Try a quiz and check each answer against the source."]
    : ["In 2025, farmers harvested less land.", "How much corn grew on each hectare?", "See how area and yield changed the harvest."];
  const effects = useEffectsEnabled();
  const reduced = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [mode, setMode] = useState<"auto" | "paused" | "play" | "done">("auto");
  const playing = mode === "play" || (mode === "auto" && effects && !reduced);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (scene < 2) setScene(scene + 1);
      else setMode("done");
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [playing, scene]);

  return <header className={styles.intro} data-playing={playing}>
    <div className={styles.scene} key={scene} data-scene={scene} aria-hidden />
    <div className={styles.overlay}>
      <div className={styles.kicker}>{lecture ? "Android app / Browser demo" : "Philippines / 2024–2025"}</div>
      <h1>{lecture ? "LectureMind" : "SAKA · Corn harvest"}</h1>
      <p key={scene}>{mode === "done" ? (lecture ? "Study a sample lecture in your browser." : "Explore the national figures and compare regions.") : captions[scene]}</p>
      <div className={styles.controls}>
        <button type="button" onClick={() => {
          if (mode === "done") setScene(0);
          setMode(playing ? "paused" : "play");
        }}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          {playing ? "Pause" : mode === "done" ? "Replay intro" : mode === "paused" ? "Resume" : "Play intro"}
        </button>
        {mode !== "done" && <button type="button" onClick={() => {
          setMode("done");
          document.getElementById("experience")?.focus();
        }}><SkipForward aria-hidden />Skip intro</button>}
      </div>
    </div>
  </header>;
}
