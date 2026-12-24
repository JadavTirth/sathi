"use client";

import dynamic from "next/dynamic";
import { RouteStrip } from "./RouteStrip";

const SathiRide3D = dynamic(
  () => import("./SathiRide3D").then((m) => m.SathiRide3D),
  {
    ssr: false,
    loading: () => <RouteStrip />,
  }
);

export function HeroStageShell() {
  return <SathiRide3D />;
}
