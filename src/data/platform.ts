import type { CareerRole, FaqItem, RoadmapPhase, WorkflowStep } from "@/types";

export const driverWorkflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: "Register",
    description: "Create an account using mobile OTP verification.",
    detail: "Single account per person backed by SMS OTP and hash verification.",
  },
  {
    step: 2,
    title: "Complete identity verification",
    description: "Verify identity and driving credentials through DigiLocker.",
    detail:
      "Planned integration checks Aadhaar, driving licence, and live-camera selfie.",
  },
  {
    step: 3,
    title: "Add vehicle details",
    description: "Pull car or bike details directly from the official RC.",
    detail:
      "Model is read from the Registration Certificate—never typed—plus colour and photo.",
  },
  {
    step: 4,
    title: "Select start and destination",
    description: "Enter origin and destination anywhere in India.",
    detail:
      "Works across cities, highways, towns, and rural village corridors.",
  },
  {
    step: 5,
    title: "Choose route",
    description: "Pick your exact road when multiple highway options exist.",
    detail:
      "Passengers only match with vehicles actually passing along their chosen road.",
  },
  {
    step: 6,
    title: "Set departure date and time",
    description: "Departure time is required—even for leaving in 5 minutes.",
    detail:
      "Office commuters can also save a recurring weekly schedule once.",
  },
  {
    step: 7,
    title: "Set available seats",
    description: "Declare empty seats for cars or two-wheelers on short trips.",
    detail:
      "Short trips (initial 50 km threshold) support car or bike; longer trips are car only.",
  },
  {
    step: 8,
    title: "Select booking mode",
    description: "Choose Instant confirmation or Approve-first per ride.",
    detail:
      "Unanswered requests and unpaid approvals expire automatically so seats stay accurate.",
  },
  {
    step: 9,
    title: "Publish ride",
    description: "The platform computes segment ETAs and opens seats to travellers.",
    detail:
      "Route geometry is fetched once on publish; passenger searches run on our spatial database.",
  },
];

export const passengerWorkflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: "Enter pickup",
    description: "Set where you want to join along a road or town.",
    detail: "Works for major cities as well as intermediate villages.",
  },
  {
    step: 2,
    title: "Enter destination",
    description: "Choose where you need to get off along the corridor.",
    detail: "You only pay for your segment, never the driver's full journey.",
  },
  {
    step: 3,
    title: "Select date",
    description: "Pick your travel date for intercity, commute, or local trips.",
    detail: "One matching engine handles all three trip categories.",
  },
  {
    step: 4,
    title: "Optionally select preferred time",
    description: "Filter by arrival window at your stop—or browse all cars.",
    detail:
      "Leave time blank to see every vehicle travelling that road on your date.",
  },
  {
    step: 5,
    title: "Explore matching vehicles",
    description: "Compare hosts whose route passes both your pickup and drop.",
    detail: "See segment-specific seat availability and pickup ETA.",
  },
  {
    step: 6,
    title: "Review driver and vehicle information",
    description: "Inspect verified driver selfie, RC-sourced vehicle model, and colour.",
    detail: "For borrowed vehicles, see both who is driving and who owns the car.",
  },
  {
    step: 7,
    title: "Select a seat",
    description: "Reserve an open seat for your exact road segment.",
    detail:
      "Database transactions lock segments atomically to prevent double booking.",
  },
  {
    step: 8,
    title: "Book and pay",
    description: "Confirm via Instant booking or wait for host approval.",
    detail:
      "Planned server-verified UPI and card checkout; number plate reveals upon confirmation.",
  },
  {
    step: 9,
    title: "Meet at the suggested pickup location",
    description: "Walk to a safe common stopping point along the host's road.",
    detail:
      "Suggested safe roadside point with Street View preview—no host detours.",
  },
  {
    step: 10,
    title: "Complete the journey and rate the experience",
    description: "Follow live ride steps from pickup to drop-off, then rate.",
    detail:
      "Active-ride location sharing, in-app chat, and post-ride reporting.",
  },
];

export const roadmapPhases: RoadmapPhase[] = [
  {
    phase: 1,
    scope: "Backend setup, login, live-camera selfie",
    outcome: "Users can register and authenticate",
  },
  {
    phase: 2,
    scope: "Posting rides with route choice, segment ETAs, search, pickup points",
    outcome: "Rides can be published and discovered",
  },
  {
    phase: 3,
    scope: "Instant & Approve-first booking, segment seat locking, test payments",
    outcome: "Seats can be reserved and paid in test flow",
  },
  {
    phase: 4,
    scope: "RC-sourced vehicles, car photos, 24-hour owner permission flow",
    outcome: "Passengers verify exact driver and vehicle identity",
  },
  {
    phase: 5,
    scope: "Active-ride live location, in-app chat, ride status milestones",
    outcome: "Trips operate end to end",
  },
  {
    phase: 6,
    scope: "Weekly commute schedules, push alerts, ratings and reporting",
    outcome: "Daily office commuters are supported",
  },
  {
    phase: 7,
    scope: "Live DigiLocker, Razorpay Route host payouts, Play Store release",
    outcome: "Public launch readiness",
  },
];

export const safetyVerificationMatrix = [
  {
    role: "Passenger",
    documents: "Aadhaar via DigiLocker",
    notes:
      "Minimum necessary details retained (name, DOB, gender, last 4 digits, and uniqueness hash).",
  },
  {
    role: "Vehicle Owner (Driving)",
    documents: "Aadhaar, Driving Licence, Vehicle RC via DigiLocker",
    notes:
      "Vehicle make and model are pulled from RC records rather than typed manually.",
  },
  {
    role: "Non-Owner Driver (Borrowed Car)",
    documents: "Own Aadhaar & Driving Licence + Owner's 24-Hour Permission",
    notes:
      "Passengers see who is driving and whose car it is; withdrawing permission cancels & refunds upcoming rides.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "Is this a commercial taxi or cab-booking service?",
    answer:
      "No. The platform is designed strictly around private-vehicle seat sharing and fuel cost splitting among people already travelling along the same road. It is not a taxi aggregator.",
  },
  {
    question: "How is segment-based booking different from standard carpooling?",
    answer:
      "Instead of locking a seat for the entire origin-to-destination trip, seats are tracked segment by segment. One passenger can ride Ahmedabad to Sihor, and another can book that same seat from Sihor to Bhavnagar.",
  },
  {
    question: "Can someone join or leave at a small town or village on the highway?",
    answer:
      "Yes. Because matching works along the host's exact road geometry with ETAs at every point, travellers in intermediate towns like Dholera or Sihor can board or alight at safe roadside pickup points without forcing the driver off-route.",
  },
  {
    question: "Are DigiLocker verification, payments, and live tracking currently live?",
    answer:
      "Not yet on this public preview website. Live DigiLocker checks, Razorpay Route host payouts, and mobile app workflows are part of our phased product rollout and require company registration and regulatory alignment before public launch.",
  },
  {
    question: "Are the per-kilometre rates shown in the calculator final?",
    answer:
      "No. All kilometre rates and platform fee examples shown on this site are illustrative educational models. Final cost-sharing parameters and legal review under India's Motor Vehicle Aggregator Guidelines are still pending.",
  },
];

/**
 * Keep empty by default until actual roles are approved and opened.
 * Adding objects here renders live listings automatically on /careers.
 */
export const openPositions: CareerRole[] = [];
