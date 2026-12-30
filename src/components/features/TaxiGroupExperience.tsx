import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const fiveStepFlow = [
  {
    number: "01",
    title: "Choose Shared or Personal",
    detail:
      "Inside the Sathi app, choose Shared Taxi to group with fellow travellers or Personal Taxi to reserve an entire cab privately.",
  },
  {
    number: "02",
    title: "Enter Your Travel Details",
    detail:
      "Share pickup location, destination, travel date, preferred time, passenger count, and luggage count with bag size.",
  },
  {
    number: "03",
    title: "Sathi Checks Route & Capacity",
    detail:
      "The system checks other travellers' routes, timings, total passenger headcount, and luggage space to assemble one compatible group.",
  },
  {
    number: "04",
    title: "One Suitable Taxi Assigned",
    detail:
      "A group is formed only after confirming an available vehicle can accommodate every passenger and all bags.",
  },
  {
    number: "05",
    title: "Review, Confirm & Travel Together",
    detail:
      "Review group details, vehicle assignment, and estimated shared fare before meeting at pickup to travel together.",
  },
] as const;

const exampleTravelDetails = [
  { label: "From", value: "Ahmedabad" },
  { label: "To", value: "Bhavnagar" },
  { label: "Passengers", value: "2 people" },
  { label: "Luggage", value: "2 medium bags" },
  { label: "Travel date", value: "Selected date" },
] as const;

const matchingRules = [
  "Match people travelling in the same direction along compatible routes.",
  "Align departure windows and practical pickup locations.",
  "Count total passengers across every request, not just the number of bookings.",
  "Check total luggage quantity and bag size before assigning a vehicle.",
  "Never confirm a group until a taxi with sufficient seats and boot space is available.",
  "If no group fits, offer a nearby departure time or an instant Personal Taxi option.",
] as const;

const comparisonRows = [
  {
    aspect: "How It Starts",
    shared: "Sathi matches travellers",
    personal: "Customer books directly",
  },
  {
    aspect: "Route Selection",
    shared: "Same or compatible route",
    personal: "Customer chooses journey",
  },
  {
    aspect: "Fare Structure",
    shared: "Fare shared between group",
    personal: "Customer pays full fare",
  },
  {
    aspect: "Vehicle Allocation",
    shared: "Taxi assigned for group",
    personal: "Entire taxi reserved privately",
  },
] as const;

const simplifiedCorridors = [
  {
    label: "01 · Airport Corridors",
    title: "Airport Approach Roads",
    detail:
      "Connect travellers heading along major airport approach roads toward city neighbourhoods or nearby highways.",
  },
  {
    label: "02 · Intercity",
    title: "City to City Highways",
    detail:
      "Turn expensive one-way intercity cab journeys into shared group travel across intercity highways.",
  },
  {
    label: "03 · Regional",
    title: "Towns & Village Corridors",
    detail:
      "Group travellers sharing highway routes toward regional towns and intermediate destinations in one vehicle.",
  },
] as const;

function HeroConvergenceVisual() {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 600 440"
        fill="none"
        className="h-auto w-full"
        aria-label="Illustration showing three travellers on the same Ahmedabad to Bhavnagar route merging into one shared taxi"
      >
        <circle
          cx="340"
          cy="220"
          r="178"
          stroke="#E8ECF2"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="340" cy="220" r="120" fill="#F8F9FB" />

        {/* Converging route tracks emerging from each traveller box */}
        <path
          d="M180 92 C230 92, 238 214, 290 220"
          stroke="#236BFE"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M172 220 L290 220"
          stroke="#101828"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M180 348 C230 348, 238 226, 290 220"
          stroke="#16A36A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Shared main highway extending to destination */}
        <path
          d="M290 220 L512 220"
          stroke="#101828"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M296 220 L506 220"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />

        {/* Traveller A pill */}
        <g transform="translate(18, 60)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#E8ECF2"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#EAF2FF" />
          <circle cx="24" cy="32" r="5" fill="#236BFE" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller A · 2 ppl
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            2 bags · Same road
          </text>
        </g>

        {/* Traveller B pill */}
        <g transform="translate(10, 188)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#101828"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#EEF2FA" />
          <circle cx="24" cy="32" r="5" fill="#101828" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller B · 1 person
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            1 bag · Compatible time
          </text>
        </g>

        {/* Traveller C pill */}
        <g transform="translate(18, 316)">
          <rect
            width="162"
            height="64"
            rx="10"
            fill="#FFFFFF"
            stroke="#E8ECF2"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="32" r="12" fill="#E9F7F2" />
          <circle cx="24" cy="32" r="5" fill="#16A36A" />
          <text
            x="46"
            y="28"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Traveller C · 1 person
          </text>
          <text
            x="46"
            y="46"
            fill="#667085"
            fontSize="11"
            fontFamily="system-ui, sans-serif"
          >
            1 bag · Shared route
          </text>
        </g>

        {/* Group Match Junction Node */}
        <circle cx="290" cy="220" r="22" fill="#236BFE" />
        <circle cx="290" cy="220" r="10" fill="#FFFFFF" />
        <text
          x="290"
          y="182"
          textAnchor="middle"
          fill="#236BFE"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          1 GROUP MATCHED
        </text>

        {/* Stylized One Shared Taxi silhouette */}
        <g transform="translate(340, 174)">
          <rect x="44" y="4" width="32" height="10" rx="3" fill="#F5B800" />
          <path
            d="M14 40 L28 16 C31 12 36 10 42 10 L82 10 C89 10 94 13 98 18 L112 40 L122 44 C125 46 126 50 126 54 L126 62 C126 65 123 68 120 68 L8 68 C5 68 2 65 2 62 L2 48 C2 44 7 41 14 40 Z"
            fill="#101828"
          />
          <path
            d="M32 18 L57 18 L57 36 L22 36 Z"
            fill="#72C8FF"
            opacity="0.85"
          />
          <path
            d="M64 18 L86 18 L101 36 L64 36 Z"
            fill="#72C8FF"
            opacity="0.85"
          />
          <rect x="18" y="44" width="88" height="3" rx="1.5" fill="#236BFE" />
          <circle
            cx="30"
            cy="68"
            r="12"
            fill="#101828"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <circle
            cx="98"
            cy="68"
            r="12"
            fill="#101828"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        </g>

        {/* Destination marker */}
        <g transform="translate(490, 198)">
          <circle cx="22" cy="22" r="22" fill="#16A36A" opacity="0.14" />
          <circle cx="22" cy="22" r="9" fill="#16A36A" />
          <text
            x="22"
            y="62"
            textAnchor="middle"
            fill="#101828"
            fontSize="12"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            Bhavnagar
          </text>
          <text
            x="22"
            y="78"
            textAnchor="middle"
            fill="#667085"
            fontSize="10"
            fontFamily="monospace"
          >
            4 TRAVELLERS · 1 TAXI
          </text>
        </g>

        <text
          x="290"
          y="396"
          textAnchor="middle"
          fill="#667085"
          fontSize="11"
          fontFamily="monospace"
        >
          ILLUSTRATIVE GROUP CONCEPT · SHARED FARE
        </text>
      </svg>
    </div>
  );
}

export function TaxiGroupExperience() {
  return (
    <div className="bg-white text-[#101828]">
      {/* 01 · FULL-SCREEN HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between border-b border-[#E8ECF2] bg-white pt-6 pb-8 sm:pt-10 sm:pb-10">
        <PageContainer className="flex flex-1 flex-col justify-between gap-10">
          <div>
            <Breadcrumbs items={[{ label: "Sathi Taxi" }]} />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                <span className="h-2 w-2 rounded-full bg-[#236BFE]" />
                Sathi Taxi · Concept Explained
              </span>

              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#101828] sm:text-5xl lg:text-[58px]">
                Your Destination.
                <br />
                Their Destination.
                <br />
                <span className="text-[#236BFE]">One Taxi.</span>
              </h1>

              <div className="max-w-xl space-y-3">
                <p className="text-lg font-medium leading-snug text-[#101828] sm:text-xl">
                  Don&apos;t book an expensive taxi alone. Find people going your
                  way.
                </p>
                <p className="text-base leading-relaxed text-[#667085]">
                  Instead of hiring separate cabs on the same corridor, Sathi
                  brings travellers together into one group matched by route,
                  timing, seats and luggage capacity—or lets you reserve a
                  Personal Taxi privately.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#group-matching"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B5BE0]"
                >
                  <span>How Shared Taxi Works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#travel-your-way"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#101828]/20 bg-white px-6 py-3 text-sm font-semibold text-[#101828] transition-colors hover:border-[#101828] hover:bg-[#F8F9FB]"
                >
                  <span>Personal Taxi Option</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroConvergenceVisual />
            </div>
          </div>

          {/* Quiet fold footer strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8ECF2] pt-5 text-xs text-[#667085]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono uppercase tracking-wider text-[#101828]">
                Corridors:
              </span>
              <span>Airport Approach Roads</span>
              <span>Intercity Highways</span>
              <span>City to Town Routes</span>
            </div>
            <a
              href="#travel-your-way"
              className="inline-flex items-center gap-1.5 font-medium text-[#101828] hover:text-[#236BFE]"
            >
              <span>See Shared vs Personal</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </PageContainer>
      </section>

      {/* 02 · CHOOSE YOUR TAXI — SPLIT ARCHITECTURAL EXPLANATION */}
      <section id="travel-your-way" className="border-b border-[#E8ECF2]">
        <PageContainer className="py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                02 · Two Modes Explained
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
                Travel Your Way.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#667085]">
              Shared Taxi lowers travel costs by uniting fellow travellers on
              one road. Personal Taxi remains available whenever you want the
              entire vehicle privately.
            </p>
          </div>
        </PageContainer>

        <div className="grid border-t border-[#E8ECF2] lg:grid-cols-2">
          {/* Shared Taxi Half (Highlighted Primary Mode) */}
          <div className="flex flex-col justify-between bg-[#081121] px-6 py-12 text-white sm:px-12 lg:py-16">
            <div className="mx-auto w-full max-w-xl space-y-6">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#72C8FF]">
                01 · Group Matched (Primary)
              </span>

              <div className="space-y-3">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-white">
                  Shared Taxi
                </h3>
                <p className="text-base leading-relaxed text-[#D5D9EA]">
                  Get matched with travellers going to the same destination.
                  Share the taxi and fare.
                </p>
              </div>

              <ul className="divide-y divide-white/10 border-t border-white/10 text-sm">
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Matching</span>
                  <span className="font-medium text-white">
                    Same or compatible route & time
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Capacity check</span>
                  <span className="font-medium text-white">
                    Total passengers + bag volume checked
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#98A2B3]">Fare</span>
                  <span className="font-medium text-[#34D399]">
                    Divided across the matched group
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="#group-matching"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#72C8FF] hover:underline"
                >
                  <span>See how group matching works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Personal Taxi Half (Secondary Private Alternative) */}
          <div className="flex flex-col justify-between border-t border-[#E8ECF2] bg-[#F8F9FB] px-6 py-12 text-[#101828] sm:px-12 lg:border-t-0 lg:border-l lg:py-16">
            <div className="mx-auto w-full max-w-xl space-y-6">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                02 · Private Alternative
              </span>

              <div className="space-y-3">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#101828]">
                  Personal Taxi
                </h3>
                <p className="text-base leading-relaxed text-[#667085]">
                  Your own taxi. Travel privately with your chosen passengers.
                  Reserve the entire vehicle directly.
                </p>
              </div>

              <ul className="divide-y divide-[#E8ECF2] border-t border-[#E8ECF2] text-sm">
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Direct mode</span>
                  <span className="font-medium text-[#101828]">
                    No group matching required
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Schedule</span>
                  <span className="font-medium text-[#101828]">
                    Your exact route & pickup time
                  </span>
                </li>
                <li className="flex items-center justify-between py-3.5">
                  <span className="text-[#667085]">Vehicle</span>
                  <span className="font-medium text-[#101828]">
                    Entire cab reserved privately
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <a
                  href="#mode-comparison"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#236BFE] hover:underline"
                >
                  <span>Compare Shared vs Personal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · SIGNATURE SECTION — GROUP MATCHING EXPLANATION (NO CARDS, SHORT EDITORIAL FLOW) */}
      <section
        id="group-matching"
        className="bg-[#0A2622] py-12 text-white sm:py-14"
      >
        <PageContainer>
          <div className="max-w-2xl space-y-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#6EE7B7]">
              Group Matching System
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              How Sathi brings travellers together
            </h2>
            <p className="text-base leading-relaxed text-[#D1FAE5]/85">
              Instead of three separate cabs, people heading the same way join
              one taxi—only after seats and luggage space are verified.
            </p>
          </div>

          <div className="mt-8 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:gap-12">
            {/* Step 1: Same Road Requests */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold uppercase tracking-widest text-[#6EE7B7]">
                  01 · Same Road
                </span>
                <span className="font-mono text-white/75">
                  Ahmedabad → Bhavnagar
                </span>
              </div>

              <ul className="divide-y divide-white/15 border-t border-white/15">
                {[
                  { name: "Traveller A", info: "2 people · 2 bags" },
                  { name: "Traveller B", info: "1 person · 1 bag" },
                  { name: "Traveller C", info: "1 person · 1 bag" },
                ].map((traveller) => (
                  <li
                    key={traveller.name}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <span className="font-display font-semibold text-white">
                      {traveller.name}
                    </span>
                    <span className="text-[#D1FAE5]/80">{traveller.info}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step 2: Capacity Verified */}
            <div className="space-y-4 border-t border-white/15 pt-8 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-[#F5B800]">
                02 · Fit Check
              </span>

              <dl className="divide-y divide-white/15 border-t border-white/15 text-sm">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#D1FAE5]/75">Seats needed</dt>
                  <dd className="font-mono font-semibold text-white">
                    2 + 1 + 1 = 4
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#D1FAE5]/75">Luggage</dt>
                  <dd className="font-mono font-semibold text-[#6EE7B7]">
                    4 bags fit
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#D1FAE5]/75">If no fit</dt>
                  <dd className="font-medium text-white/90">
                    New time or Personal Taxi
                  </dd>
                </div>
              </dl>
            </div>

            {/* Step 3: Short Outcome */}
            <div className="space-y-4 border-t border-white/15 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-[#6EE7B7]">
                03 · Outcome
              </span>

              <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-white">
                One shared taxi.
                <br />
                <span className="text-[#F5B800]">4 travellers, 1 fare split.</span>
              </h3>

              <p className="text-sm leading-relaxed text-[#D1FAE5]/85">
                All 4 seats and 4 bags travel in one suitable vehicle—each
                party pays their share instead of hiring three cabs.
              </p>
            </div>
          </div>

          <p className="mt-7 border-t border-white/15 pt-4 text-xs leading-relaxed text-[#D1FAE5]/65">
            Illustrative example—Sathi assigns a taxi only after verifying
            available seats and luggage space.
          </p>
        </PageContainer>
      </section>

      {/* 04 · 5-STEP PROCESS & EXAMPLE APP TRAVEL DETAILS (EXPLANATION ONLY) */}
      <section className="border-b border-[#E8ECF2] py-10 sm:py-12">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                  03–05 · Step-by-Step Explanation
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-4xl">
                  From travel details to one shared taxi.
                </h2>
              </div>

              <ol className="divide-y divide-[#E8ECF2] border-y border-[#E8ECF2]">
                {fiveStepFlow.map((step) => (
                  <li key={step.number} className="flex gap-4 py-4">
                    <span className="font-mono text-sm font-semibold text-[#236BFE]">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-[#101828]">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#667085]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Pure editorial example of inputs collected inside the Sathi app */}
            <div className="border border-[#E8ECF2] bg-[#F8F9FB] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8ECF2] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#236BFE]">
                    Example · Your Travel Details
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#101828]">
                    What the Sathi app collects before matching
                  </h3>
                </div>
                <span className="bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#667085]">
                  Illustrative concept
                </span>
              </div>

              <dl className="mt-6 divide-y divide-[#E8ECF2] border-y border-[#E8ECF2] bg-white">
                {exampleTravelDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 px-5 py-4 text-sm"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-[#667085]">
                      {item.label}
                    </dt>
                    <dd className="font-semibold text-[#101828]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 space-y-3 border-l-2 border-[#16A36A] bg-white px-5 py-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#16A36A]">
                  Ready for matching in the app
                </p>
                <p className="text-sm leading-relaxed text-[#667085]">
                  Using these details, the matching system pairs this 2-person
                  request with compatible fellow travellers (such as{" "}
                  <strong className="font-medium text-[#101828]">
                    Traveller B · 1 person
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[#101828]">
                    Traveller C · 1 person
                  </strong>
                  ) and verifies combined passenger count plus boot space before
                  assigning one taxi.
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 05 · COMPARISON LEDGER + 6 MATCHING RULES + CORRIDORS */}
      <section id="mode-comparison" className="py-12 sm:py-14">
        <PageContainer className="space-y-14">
          <div>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                Mode Comparison
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828]">
                Shared Taxi vs Personal Taxi
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto border-t border-[#101828]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E8ECF2]">
                    <th className="py-4 pr-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#667085]">
                      How It Works
                    </th>
                    <th className="py-4 px-4 font-display text-base font-semibold text-[#236BFE]">
                      Shared Taxi
                    </th>
                    <th className="py-4 pl-4 font-display text-base font-semibold text-[#101828]">
                      Personal Taxi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECF2]">
                  {comparisonRows.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-4 pr-4 font-medium text-[#667085]">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-4 font-semibold text-[#101828]">
                        {row.shared}
                      </td>
                      <td className="py-4 pl-4 text-[#101828]">
                        {row.personal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#236BFE]">
                Matching Rules
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#101828]">
                Six rules checked before any taxi is assigned.
              </h2>
            </div>

            <div className="mt-8 grid gap-x-10 gap-y-0 border-t border-[#E8ECF2] md:grid-cols-2">
              {matchingRules.map((rule, idx) => (
                <div
                  key={rule}
                  className="flex items-start gap-3.5 border-b border-[#E8ECF2] py-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#236BFE]">
                    <Check className="h-3 w-3" />
                  </span>
                  <div className="flex gap-2.5 text-sm leading-relaxed text-[#101828]">
                    <span className="font-mono text-xs font-semibold text-[#667085]">
                      0{idx + 1}
                    </span>
                    <span>{rule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E8ECF2] pt-12">
            <div className="grid gap-8 md:grid-cols-3">
              {simplifiedCorridors.map((item) => (
                <div key={item.title} className="space-y-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#236BFE]">
                    {item.label}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#101828]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#667085]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-l-2 border-[#236BFE] pl-4 text-xs leading-relaxed text-[#667085]">
              <strong className="font-semibold text-[#101828]">
                Transparency Note:
              </strong>{" "}
              Airport corridor connections coordinate pickups along public
              approach roads. No formal airport authority partnerships or
              exclusive terminal pickup bays are claimed at this stage.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* 06 · DARK EDITORIAL CLOSING CTA */}
      <section className="bg-[#081121] py-16 text-white sm:py-20">
        <PageContainer className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#72C8FF]">
              Smarter Shared Travel
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Don&apos;t book an expensive taxi alone. Travel together on the
              same road.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-lg bg-[#236BFE] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1B5BE0]"
            >
              <span>How Sathi Works</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/50"
            >
              <span>Mobility & Airport Enquiries</span>
            </Link>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
