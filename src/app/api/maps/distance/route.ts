import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const distanceRequestSchema = z.object({
  origin: z.string().trim().min(2).max(160),
  destination: z.string().trim().min(2).max(160),
  originPlaceId: z.string().trim().max(200).optional(),
  destinationPlaceId: z.string().trim().max(200).optional(),
});

interface DistanceMatrixResponse {
  status: string;
  error_message?: string;
  origin_addresses?: string[];
  destination_addresses?: string[];
  rows?: Array<{
    elements?: Array<{
      status: string;
      distance?: { text: string; value: number };
      duration?: { text: string; value: number };
    }>;
  }>;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.MAPS_API_KEY?.trim();

  let parsedBody: z.infer<typeof distanceRequestSchema>;
  try {
    const raw = await req.json();
    const result = distanceRequestSchema.safeParse(raw);
    if (!result.success) {
      return NextResponse.json(
        { error: "Please enter valid origin and destination names." },
        { status: 400 }
      );
    }
    parsedBody = result.data;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  const originParam = parsedBody.originPlaceId
    ? `place_id:${parsedBody.originPlaceId}`
    : parsedBody.origin;
  const destinationParam = parsedBody.destinationPlaceId
    ? `place_id:${parsedBody.destinationPlaceId}`
    : parsedBody.destination;

  const url = new URL("https://maps.googleapis.com/maps/api/distancematrix/json");
  url.searchParams.set("origins", originParam);
  url.searchParams.set("destinations", destinationParam);
  url.searchParams.set("units", "metric");
  url.searchParams.set("region", "in");
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url.toString(), { cache: "no-store" });
    const data = (await response.json()) as DistanceMatrixResponse;

    if (!response.ok || data.status !== "OK") {
      return NextResponse.json(
        {
          configured: true,
          error: "Could not calculate route distance right now.",
        },
        { status: 502 }
      );
    }

    const element = data.rows?.[0]?.elements?.[0];
    if (!element || element.status !== "OK" || !element.distance || !element.duration) {
      return NextResponse.json(
        {
          configured: true,
          error:
            "No driving route was found between those places. Please select a clearer town or city.",
        },
        { status: 422 }
      );
    }

    const distanceKm = Math.round((element.distance.value / 1000) * 10) / 10;

    return NextResponse.json({
      configured: true,
      originName: data.origin_addresses?.[0] || parsedBody.origin,
      destinationName: data.destination_addresses?.[0] || parsedBody.destination,
      distanceMeters: element.distance.value,
      distanceKm,
      distanceText: element.distance.text,
      durationSeconds: element.duration.value,
      durationText: element.duration.text,
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        error: "Unable to reach Google Maps distance service.",
      },
      { status: 502 }
    );
  }
}
