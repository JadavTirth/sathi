import { NextRequest, NextResponse } from "next/server";

export interface PlaceSuggestion {
  placeId: string;
  mainText: string;
  secondaryText: string;
  fullName: string;
}

interface PlacesNewResponse {
  suggestions?: Array<{
    placePrediction?: {
      placeId?: string;
      text?: { text?: string };
      structuredFormat?: {
        mainText?: { text?: string };
        secondaryText?: { text?: string };
      };
    };
  }>;
  error?: { message?: string };
}

export async function GET(req: NextRequest) {
  const apiKey = process.env.MAPS_API_KEY?.trim();
  const query = req.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < 2 || query.length > 120) {
    return NextResponse.json({ configured: Boolean(apiKey), suggestions: [] });
  }

  if (!apiKey) {
    return NextResponse.json({ configured: false, suggestions: [] });
  }

  try {
    const response = await fetch(
      "https://places.googleapis.com/v1/places:autocomplete",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
        },
        body: JSON.stringify({
          input: query,
          includedRegionCodes: ["IN"],
          locationBias: {
            circle: {
              center: { latitude: 22.3, longitude: 72.5 },
              radius: 50000,
            },
          },
        }),
        cache: "no-store",
      }
    );

    const data = (await response.json()) as PlacesNewResponse;
    if (!response.ok || data.error) {
      return NextResponse.json(
        {
          configured: true,
          suggestions: [],
          error: "Unable to load place suggestions right now.",
        },
        { status: 502 }
      );
    }

    const suggestions: PlaceSuggestion[] = (data.suggestions ?? [])
      .map((item) => {
        const pred = item.placePrediction;
        const fullName = pred?.text?.text?.trim() ?? "";
        const mainText =
          pred?.structuredFormat?.mainText?.text?.trim() || fullName;
        const secondaryText =
          pred?.structuredFormat?.secondaryText?.text?.trim() ?? "";
        const placeId = pred?.placeId?.trim() ?? "";
        return { placeId, mainText, secondaryText, fullName };
      })
      .filter((s) => s.placeId && s.fullName)
      .slice(0, 6);

    return NextResponse.json({ configured: true, suggestions });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        suggestions: [],
        error: "Unable to reach location service.",
      },
      { status: 502 }
    );
  }
}
