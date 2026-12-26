"use client";

import { useMemo } from "react";

// The scene reads its colours from globals.css, so there is one place to change them.
export function useScenePalette() {
  return useMemo(() => {
    const css = getComputedStyle(document.documentElement);
    const read = (key: string) => css.getPropertyValue(key).trim();
    return {
      ground: read("--color-ground"),
      low: read("--block-low"),
      mid: read("--block-mid"),
      high: read("--block-high"),
      pulse: read("--block-pulse"),
      keyColor: read("--block-light"),
      key: Number(read("--block-key")),
      ambient: Number(read("--block-ambient")),
    };
  }, []);
}

export type ScenePalette = ReturnType<typeof useScenePalette>;
