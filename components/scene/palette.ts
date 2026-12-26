"use client";

import { useMemo, useSyncExternalStore } from "react";

export type ScenePalette = {
  ground: string;
  low: string;
  mid: string;
  high: string;
  pulse: string;
  keyColor: string;
  key: number;
  ambient: number;
};

function watch(notify: () => void) {
  const seen = new MutationObserver(notify);
  seen.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
  return () => seen.disconnect();
}

// The scene reads its colours from globals.css, so there is one place to change them.
export function useScenePalette(): ScenePalette {
  const name = useSyncExternalStore(
    watch,
    () => document.documentElement.dataset.palette ?? "",
    () => "",
  );
  return useMemo(() => {
    const css = getComputedStyle(document.documentElement);
    const read = (key: string) => css.getPropertyValue(key).trim();
    return {
      name,
      ground: read("--color-ground"),
      low: read("--block-low"),
      mid: read("--block-mid"),
      high: read("--block-high"),
      pulse: read("--block-pulse") || read("--color-pulse"),
      keyColor: read("--block-light"),
      key: Number(read("--block-key")),
      ambient: Number(read("--block-ambient")),
    };
  }, [name]);
}
