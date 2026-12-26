import { StepsRoad, type RoadStepTuple } from "./StepsRoad";

const passengerSteps: readonly RoadStepTuple[] = [
  ["Enter pickup", "Where you join", "along the road"],
  ["Destination", "Where you get off", "on the route"],
  ["Select date", "Intercity, commute", "or local trips"],
  ["Preferred time", "Optional window", "at your stop"],
  ["Find vehicles", "Compare routes", "and seat count"],
  ["Driver details", "Verified photo,", "RC car model"],
  ["Select a seat", "Book just your", "road stretch"],
  ["Book & pay", "Instant or host", "approval mode"],
  ["Meet at pickup", "Safe roadside stop,", "no host detour"],
  ["Ride & rate", "Follow live trip,", "share feedback"],
];

export function PassengerStepsRoad() {
  return <StepsRoad steps={passengerSteps} />;
}
