import {
  Sprout,
  Factory,
  Package,
  Ship,
} from "lucide-react";

const steps = [
  {
    icon: Sprout,
    title: "Harvesting",
    desc: "Natural sap collected directly from Indonesian farmers.",
  },
  {
    icon: Factory,
    title: "Processing",
    desc: "Processed hygienically with export quality standards.",
  },
  {
    icon: Package,
    title: "Packaging",
    desc: "Packed securely for powder and liquid export.",
  },
  {
    icon: Ship,
    title: "Global Delivery",
    desc: "Ready for worldwide shipping and wholesale distribution.",
  },
];

export default function FarmToMarketSection() {
  return (
    <section className="bg-[#faf8f5] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            Supply Chain
          </span>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            From Farm To Global Market
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            We ensure every product goes through
            a reliable process before reaching
            international buyers.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="rounded-[32px] bg-white p-8 text-center shadow-sm"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100">
                  <Icon className="h-10 w-10 text-amber-700" />
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-600">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}