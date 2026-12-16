import type { RouteStopData } from "@/types";
import { RouteStop } from "./RouteStop";

interface RouteTimelineProps {
  stops: RouteStopData[];
  activeStopIndex: number;
  onSelectStop: (index: number) => void;
}

export function RouteTimeline({
  stops,
  activeStopIndex,
  onSelectStop,
}: RouteTimelineProps) {
  return (
    <div className="space-y-2.5" aria-label="Route stops timeline">
      {stops.map((stop, idx) => (
        <RouteStop
          key={stop.id}
          stop={stop}
          index={idx}
          active={idx === activeStopIndex}
          passed={idx < activeStopIndex}
          onSelect={() => onSelectStop(idx)}
        />
      ))}
    </div>
  );
}
