"use client";

import { Sparkles } from "lucide-react";
import { useEffectsEnabled } from "@/components/use-effects-enabled";
import { setEffectsEnabled } from "@/lib/effects-preference";

export function EffectsToggle({ mobile = false }: { mobile?: boolean }) {
  const enabled = useEffectsEnabled();
  return (
    <button
      className={`effects-toggle${mobile ? " effects-toggle--mobile" : ""}`}
      type="button"
      aria-label={`Turn ${enabled ? "off" : "on"} visual effects`}
      aria-pressed={enabled}
      title="Matrix background, virus build, and one opening journey to the footer"
      onClick={() => setEffectsEnabled(!enabled)}
    >
      <Sparkles aria-hidden="true" />
      <span>Effects {enabled ? "on" : "off"}</span>
    </button>
  );
}
