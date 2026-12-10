"use client";

import { useSyncExternalStore } from "react";
import { EFFECTS_CHANGE_EVENT, getEffectsEnabled } from "@/lib/effects-preference";

function subscribe(callback: () => void) {
  window.addEventListener(EFFECTS_CHANGE_EVENT, callback);
  return () => window.removeEventListener(EFFECTS_CHANGE_EVENT, callback);
}

export function useEffectsEnabled() {
  return useSyncExternalStore(subscribe, getEffectsEnabled, () => false);
}
