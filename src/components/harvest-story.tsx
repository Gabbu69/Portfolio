"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, MapPinned, ChartSpline, BookOpen } from "lucide-react";
import { answers, change, corn, predictionKey } from "@/lib/showcase";
import { HarvestChallenge } from "./harvest-challenge";
import styles from "./showcase.module.css";

const subscribe = () => () => {};
function savedAnswer() {
  try {
    const saved = sessionStorage.getItem(predictionKey);
    return answers.find(answer => answer === saved) ?? "";
  } catch { return ""; }
}
const figures = [
  ["Smaller harvested area", corn.area],
  ["Higher yield per hectare", corn.yield],
  ["Net change", change],
] as const;

export function HarvestStory() {
  const fromHome = useSyncExternalStore(subscribe, savedAnswer, () => "");
  const [selection, setSelection] = useState<string | null>(null);
  const pick = selection ?? fromHome;
  const show = !!pick;
  return <section className={styles.experience} tabIndex={-1} id="experience" aria-label="Corn harvest challenge">
    <div className={styles.story}>
      <div className={styles.storyCopy}>
        <div className={styles.kicker}>National harvest / Corn</div>
        <h2>{show ? "More corn from less land." : "What changed in 2025?"}</h2>
        {show && pick !== "skip" && <p className={styles.feedback} role="status">
          {pick === "It rose" ? "You got it right. Production rose." : pick === "It fell" ? "You predicted a drop. Production rose." : "You expected a steady harvest. Production rose."}
        </p>}
        {show ? <p>Farmers harvested about 17,385 fewer hectares than in 2024. Each hectare produced more corn on average, so the total harvest grew by 2.22%.</p>
          : <HarvestChallenge onAnswer={setSelection} />}
        <button className={styles.secondary} onClick={() => setSelection(show ? "" : "skip")}>{show ? "Try the question again" : "Reveal without guessing"}</button>
      </div>
      <div className={styles.comparison} aria-live="polite">
        {show ? <>
          <div className={styles.kicker}>Change in production · tonnes</div>
          <dl>
            {figures.map(([label, value]) => <div key={label}>
              <dt>{label}</dt><dd>{value.toLocaleString("en-US", {signDisplay:"always"})}</dd>
              <dd aria-hidden className={styles.scale}>
                <span style={{width: Math.abs(value) / corn.yield * 74 + "%", [value < 0 ? "right" : "left"]: value < 0 ? "78%" : "22%"}} />
              </dd>
            </div>)}
          </dl>
          <p>Area uses the 2024 yield. Yield uses the 2025 area. This separates their contributions without assuming what caused the yield change.</p>
        </> : <>
          <div className={styles.kicker}>Harvested area · 2025 vs 2024</div>
          <strong>−17,385 ha</strong>
          <p>The area shrank. Total production also depends on how much corn each hectare produced.</p>
        </>}
      </div>
    </div>
    <div className={styles.explore}>
      <h2>Explore SAKA</h2>
      <p>Choose a region on the map to compare production, prices and rainfall. The dashboard uses a dated snapshot. Reporting periods vary by series.</p>
      <div className={styles.actions}>
        <a className={styles.primary} href="/saka#map"><MapPinned aria-hidden />Explore the map</a>
        <a href="/saka">Full dashboard <ArrowUpRight aria-hidden /></a>
        <a href="/saka#sources"><BookOpen aria-hidden />Data sources</a>
      </div>
      <details>
        <summary>Which forecast worked better for rice?</summary>
        <p>Over 20 quarterly tests ending in September 2026, repeating the same quarter of the previous year had a smaller average absolute error than ridge regression. This comparison is for rice, separate from the corn figures above.</p>
        <a className={styles.secondary} href="/saka#forecasts"><ChartSpline aria-hidden />Compare forecasts</a>
      </details>
    </div>
  </section>;
}
