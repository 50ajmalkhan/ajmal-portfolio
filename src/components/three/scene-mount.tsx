"use client";

import dynamic from "next/dynamic";

// The 3D world runs only in the browser; every section still renders without it.
const World = dynamic(() => import("./world/world"), { ssr: false });

export function SceneMount() {
  return <World />;
}
