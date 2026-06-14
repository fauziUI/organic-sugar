import {
  ShieldCheck,
  PackageCheck,
  Truck,
  BadgeDollarSign,
  Factory,
  MessageCircleMore,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "Carefully selected palm and coconut sugar with consistent quality standards for export markets.",
  },
  {
    icon: PackageCheck,
    title: "Export Ready Packaging",
    description:
      "Available in powder, granule, and liquid forms with secure export-grade packaging.",
  },
  {
    icon: Truck,
    title: "Worldwide Shipping",
    description:
      "We support international shipping with reliable logistics for global buyers.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    description:
      "Direct sourcing from Indonesia allows us to provide competitive wholesale prices.",
  },
  {
    icon: Factory,
    title: "Stable Supply Capacity",
    description:
      "Consistent production capacity to support wholesalers, distributors, and manufacturers.",
  },
  {
    icon: MessageCircleMore,
    title: "Fast Communication",
    description:
      "Quick response and professional communication for inquiries and quotations.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="bg-[#faf8f5] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Trusted Indonesian Sugar Supplier
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            We are committed to providing premium quality
            palm sugar and coconut sugar with reliable
            service for importers and distributors worldwide.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group rounded-[32px] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 transition group-hover:bg-amber-500">
                  <Icon className="h-8 w-8 text-amber-700 transition group-hover:text-white" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}