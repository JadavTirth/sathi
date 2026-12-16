export interface RouteStopData {
  id: string;
  name: string;
  role: string;
  kmFromStart: number;
  etaOffsetMinutes: number;
  etaDisplay: string;
  pickupNote: string;
  coordinates: { x: number; y: number };
  events: string[];
}

export interface RouteSegmentData {
  id: string;
  fromStopId: string;
  toStopId: string;
  fromName: string;
  toName: string;
  distanceKm: number;
  durationMinutes: number;
  totalSeats: number;
  occupiedSeats: number;
  availableSeats: number;
  passengers: {
    seatNumber: number;
    label: string;
    boardedAt: string;
    alightsAt: string;
    status: "boarding" | "riding" | "alighting";
  }[];
}

export interface AlternativeRoadOption {
  id: string;
  name: string;
  corridor: string;
  totalDistanceKm: number;
  estimatedDuration: string;
  stops: string[];
  activeDemoCars: number;
  highlight: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  detail: string;
}

export interface RoadmapPhase {
  phase: number;
  scope: string;
  outcome: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
