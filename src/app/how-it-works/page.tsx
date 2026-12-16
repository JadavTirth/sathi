import { buildPageMetadata } from "@/config/brand";
import { driverWorkflowSteps, passengerWorkflowSteps } from "@/data/platform";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InteractiveTabs } from "@/components/interactions/InteractiveTabs";
import { FinalCtaBanner } from "@/components/common/FinalCtaBanner";
import type { WorkflowStep } from "@/types";

export const metadata = buildPageMetadata(
  "How It Works",
  "Step-by-step driver and passenger workflows for route-based carpooling and segment seat booking.",
  "/how-it-works"
);

function WorkflowTimeline({
  steps,
  accent,
}: {
  steps: WorkflowStep[];
  accent: "blue" | "green";
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {steps.map((item) => (
        <div
          key={item.step}
          className="flex flex-col justify-between rounded-2xl border border-[#E8ECF2] bg-white p-6"
        >
          <div>
            <span
              className={`inline-flex rounded-md px-2.5 py-1 font-mono text-xs font-semibold ${
                accent === "blue"
                  ? "bg-[#236BFE]/10 text-[#236BFE]"
                  : "bg-[#16A36A]/10 text-[#16A36A]"
              }`}
            >
              Step {String(item.step).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-base font-semibold text-[#101828]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
              {item.description}
            </p>
          </div>
          <p className="mt-4 border-t border-[#E8ECF2] pt-3 text-xs text-[#667085]">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <SectionContainer variant="light">
        <Breadcrumbs items={[{ label: "How It Works" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#236BFE]">
            End-to-End Journey
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#101828] sm:text-5xl">
            Designed around real roads, real schedules, and zero detours.
          </h1>
          <p className="text-base leading-relaxed text-[#667085] sm:text-lg">
            Whether you are hosting empty seats or joining a vehicle partway
            along a highway, every step keeps safety, route accuracy, and seat
            locking transparent.
          </p>
        </div>

        <div className="mt-12">
          <InteractiveTabs
            tabs={[
              {
                id: "driver",
                label: "Driver Workflow",
                badge: "9 Steps",
                content: (
                  <WorkflowTimeline steps={driverWorkflowSteps} accent="blue" />
                ),
              },
              {
                id: "passenger",
                label: "Passenger Workflow",
                badge: "10 Steps",
                content: (
                  <WorkflowTimeline
                    steps={passengerWorkflowSteps}
                    accent="green"
                  />
                ),
              },
            ]}
          />
        </div>
      </SectionContainer>

      <SectionContainer variant="white">
        <FinalCtaBanner />
      </SectionContainer>
    </>
  );
}
