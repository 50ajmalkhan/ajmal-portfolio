"use client";

import dynamic from "next/dynamic";

// Three.js runs only in the browser; the page renders fully without it.
const SceneBackground = dynamic(() => import("./scene-background"), { ssr: false });

export function SceneMount() {
  return <SceneBackground />;
}
