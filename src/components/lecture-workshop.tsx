"use client";

import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { buildReviewer, lectures } from "@/lib/lecture-review";
import styles from "./showcase.module.css";

const views = ["Notes", "Recall cards", "Quiz"] as const;
type View = typeof views[number];

function StudySet({ text }: { text: string }) {
  const cards = buildReviewer(text);
  const [view, setView] = useState<View>("Recall cards");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [attempts, setAttempts] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const quiz = view === "Quiz";
  const current = quiz ? Math.min(attempts.length, cards.length - 1) : index;
  const card = cards[current];
  const [picked, setPicked] = useState("");
  const last = current === cards.length - 1;
  const score = attempts.filter((answer, i) => answer === cards[i].answer).length;
  function next() {
    if (quiz) {
      if (!picked) return;
      setAttempts([...attempts, picked]);
      setPicked("");
      setFinished(last);
    } else if (last) {
      setView("Quiz");
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  }
  return <div className={styles.study}>
    <div role="group" className={styles.tabs} aria-label="Study mode">
      {views.map(label => <button key={label} aria-pressed={view === label} onClick={() => setView(label)}>{label}</button>)}
    </div>
    {view === "Notes" ? <div className={styles.notes}>
      {cards.map(item => <p key={item.answer}><strong>{item.answer}</strong>{item.source}</p>)}
    </div> : quiz && finished ? <div className={styles.notes}>
      <h2 role="status">Score · {score} / {cards.length}</h2>
      {cards.map((item,i) => <p key={item.answer}>
        <strong>{attempts[i] === item.answer ? "Correct" : "You chose " + attempts[i]}</strong>
        {item.source}
      </p>)}
      <button className={styles.secondary} onClick={() => { setAttempts([]); setFinished(false); }}><RotateCcw aria-hidden />Retry quiz</button>
    </div> : <>
      <div key={view + current} className={styles.taskBody} aria-live="polite">
        <div className={styles.progress} aria-hidden>
          {cards.map((item, i) => <span key={item.answer} data-active={i <= current} />)}
        </div>
        <span className={styles.kicker}>{quiz ? "Question" : "Recall card"} {current + 1} / {cards.length}</span>
        <p className={styles.prompt}>{card.prompt}</p>
      </div>
      {quiz && <div className={styles.choices} role="group" aria-label="Choose the missing term">
        {card.options.map(option => <button key={option} aria-pressed={option === picked}
          disabled={!!picked} onClick={() => setPicked(option)}>{option}{picked && option === card.answer && <Check aria-hidden />}</button>)}
      </div>}
      <div role="status" className={styles.answer}>
        {(quiz ? picked : flipped) && <>
          <strong>{quiz ? (picked === card.answer ? "Correct" : "Answer") + " · " : ""}{card.answer}</strong>
          <p>{card.source}</p>
        </>}
      </div>
      <div className={styles.actions}>
        {!quiz && <button className={styles.secondary} onClick={() => setFlipped(!flipped)}>{flipped ? "Hide answer" : "Reveal answer"}</button>}
        <button className={styles.primary} disabled={quiz && !picked} onClick={next}>
          {quiz ? (last ? "See score" : "Next question") : (last ? "Start quiz" : "Next card")} <ArrowRight aria-hidden />
        </button>
        {!quiz && index > 0 && <button onClick={() => { setIndex(index - 1); setFlipped(false); }}>Previous card</button>}
      </div>
    </>}
  </div>;
}

export function LectureWorkshop() {
  const [sample, setSample] = useState(0);
  const [generated, setGenerated] = useState(true);
  const lecture = lectures[sample];
  return <section id="experience" className={styles.experience} tabIndex={-1} aria-label="Offline reviewer">
    <div className={styles.workshop}>
      <div className={styles.source}>
        <label htmlFor="lecture-select" className={styles.kicker}>Sample lecture</label>
        <select id="lecture-select" value={sample} onChange={event => {
          setSample(Number(event.target.value));
          setGenerated(false);
        }}>
          {lectures.map(({title}, i) => <option value={i} key={title}>{title}</option>)}
        </select>
        <p>{lecture.text}</p>
        <button className={styles.secondary} onClick={() => setGenerated(!generated)}>
          {generated ? "Clear study set" : "Generate study set"}
        </button>
      </div>
      {generated ? <StudySet key={sample} text={lecture.text} /> : <div className={styles.study}>
        <h2>Ready to study?</h2>
        <p>Generate a set to extract four key terms, practice recall and take a short quiz. Each answer uses the original sentence.</p>
      </div>}
    </div>
    <p className={styles.fine}>This browser demo uses local text rules with three sample lectures. It never turns on your microphone or sends lecture text to an AI service.</p>
    <a className={styles.secondary} href="https://github.com/Gabbu69/LectureMind/releases/tag/v1.1.0-study" target="_blank" rel="noreferrer">Android Study release ↗</a>
  </section>;
}
