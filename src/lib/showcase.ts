// SAKA national production breakdown, 2025 vs 2024, in tonnes.
export const corn = { area: -57596, yield: 238330 } as const;
export const change = corn.area + corn.yield;
export const answers = ["It fell", "It rose", "No change"] as const;
export const predictionKey = "portfolio:saka:corn-2025";
export function resultText(answer: string) {
  return (answer === "It rose" ? "Correct. " : "") + "Output rose by " + change.toLocaleString("en-US") + " tonnes. Higher yield outweighed the smaller area.";
}
