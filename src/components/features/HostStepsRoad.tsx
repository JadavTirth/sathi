import { StepsRoad, type RoadStepTuple } from "./StepsRoad";

const hostSteps: readonly RoadStepTuple[] = [
  ["Register", "Sign up with", "mobile OTP"],
  ["Verify identity", "ID and licence", "via DigiLocker"],
  ["Add vehicle", "Details pulled", "from your RC"],
  ["Start and end", "Anywhere", "in India"],
  ["Choose route", "Pick your", "exact road"],
  ["Date and time", "Required, even", "5 minutes ahead"],
  ["Set seats", "Empty seats in", "your car or bike"],
  ["Booking mode", "Instant or", "approve first"],
  ["Publish", "Seats open to", "travellers"],
];

export function HostStepsRoad() {
  return <StepsRoad steps={hostSteps} />;
}
