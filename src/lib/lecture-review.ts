// Original examples for the portfolio. Each sentence defines its opening term.
export const lectures = [
  {
    title: "Database basics",
    text: "A table organizes related records in rows and columns. A primary key uniquely identifies a row in a table. A foreign key connects a row to a record in another table. An index speeds up searches for matching values.",
  },
  {
    title: "Web development",
    text: "HTML describes the structure of a web page. CSS controls how page elements look and adapt to different screens. JavaScript lets a page respond to user actions. HTTP defines how a browser requests resources from a server.",
  },
  {
    title: "Crop statistics",
    text: "Production is the total quantity of a crop harvested. Harvested area measures the land from which a crop was gathered. Yield is the amount harvested per unit of land. Farmgate price is the amount paid to a producer at the point of sale on the farm.",
  },
];

// A small browser adaptation of LectureMind's offline gap-fill reviewer. The
// controlled samples let us extract the subject instead of ranking keywords.
export function buildReviewer(text: string) {
  const sentences = text.split(/(?<=[.!?])\s+/).filter(line => line && !line.includes("[unclear]"));
  const terms = sentences.map(line => line.split(/ (?:is|measures|organizes|uniquely|connects|speeds|describes|controls|lets|defines) /)[0].replace(/^(An|A) /, ""));
  return sentences.map((source, index) => {
    const answer = terms[index];
    const prompt = source.slice(source.indexOf(answer)).replace(answer, "_____");
    const options = terms.filter(term => term !== answer);
    options.splice((index * 3 + 1) % terms.length, 0, answer);
    return { answer, prompt, source, options };
  });
}
