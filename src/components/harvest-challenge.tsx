"use client";

import { useState } from "react";
import { answers, predictionKey, resultText } from "@/lib/showcase";
import styles from "./showcase.module.css";

export function HarvestChallenge({ onAnswer }: { onAnswer?: (answer: string) => void }) {
  const [pick, setPick] = useState("");
  return (
    <div className={styles.task}>
      <p>Farmers harvested less land in 2025. What happened to Philippine corn production?</p>
      <div className={styles.answers} role="group" aria-label="Predict the change in corn production">
        {answers.map(answer => (
          <button type="button" key={answer} aria-pressed={pick === answer} onClick={() => {
            setPick(answer);
            try { sessionStorage.setItem(predictionKey, answer); } catch { /* The story also works on its own. */ }
            onAnswer?.(answer);
          }}>{answer}</button>
        ))}
      </div>
      <div className={styles.response} role="status">
        {pick ? <span key={pick}>{resultText(pick)}</span> : "Pick an answer to reveal the harvest."}
      </div>
    </div>
  );
}
