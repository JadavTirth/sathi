const coreSteps = [
  {
    number: "01",
    title: "Driver posts a ride",
    description:
      "Enters origin, destination anywhere in India, departure time, preferred road, available seats, and booking preference.",
  },
  {
    number: "02",
    title: "Passenger finds an overlapping route",
    description:
      "Searches pickup, destination, and date to match vehicles already passing both points with segment-level ETAs.",
  },
  {
    number: "03",
    title: "Passenger books an available seat",
    description:
      "Reviews verified driver and RC vehicle details, reserves an open segment seat, and meets at a safe roadside spot.",
  },
  {
    number: "04",
    title: "Both share the journey cost",
    description:
      "The passenger contributes proportionally to their segment kilometres, helping the host recover eligible fuel costs.",
  },
];

export function HowItWorksSteps() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {coreSteps.map((step) => (
        <div
          key={step.number}
          data-gsap-item
          className="flex flex-col justify-between rounded-2xl border border-[#E8ECF2] bg-white p-6"
        >
          <div>
            <span className="font-mono text-xs font-semibold text-[#236BFE]">
              STEP {step.number}
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-[#101828]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              {step.description}
            </p>
          </div>
          <div className="mt-6 h-1 w-10 rounded-full bg-[#236BFE]/20" />
        </div>
      ))}
    </div>
  );
}
