"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, AudioLines, BookOpenCheck, Sprout } from "lucide-react";
import { useState } from "react";
import { lectures, buildReviewer } from "@/lib/lecture-review";
import { HarvestChallenge } from "./harvest-challenge";
import styles from "./showcase.module.css";

function LecturePreview() {
  const [generated, setGenerated] = useState(false);
  const first = lectures[0];
  const card = generated ? buildReviewer(first.text)[0] : null;
  return <div className={styles.task}>
    <p>Turn a short lecture on databases into recall cards and a practice quiz.</p>
    <div className={styles.answers}>
      <button type="button" onClick={() => setGenerated(!generated)} aria-pressed={generated}>
        <BookOpenCheck aria-hidden />{generated ? "Show source" : "Make a recall card"}
      </button>
    </div>
    <div className={styles.response} role="status">
      <span key={String(generated)}>{card ? card.prompt : first.text.split(".")[0] + "."}</span>
    </div>
  </div>;
}

export function FlagshipCard({ slug, title }: {slug: string; title: string}) {
  const lecture = slug === "lecturemind";
  const Icon = lecture ? AudioLines : Sprout;
  const path = "/projects/" + slug;
  return (
    <article className={styles.feature} id={"project-" + slug} data-project={slug} data-virus-reveal={"project-" + slug}>
      <div className={styles.landscape} aria-hidden="true" />
      <div className={styles.info}>
        <div className={styles.kicker}><Icon aria-hidden />{lecture ? "Software engineering / Android" : "Data analytics / Philippines"}</div>
        <h3>{title}</h3>
        {lecture ? <LecturePreview /> : <HarvestChallenge />}
        <div className={styles.actions}>
          <Link href={path + "/demo"} prefetch={false} className={styles.primary}>
            {lecture ? "Study the lecture" : "Explore harvests"} <ArrowRight aria-hidden />
          </Link>
          <Link href={path} prefetch={false} aria-label={"Read " + title + " case study"}>Case study <ArrowUpRight aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
}
