import Image from "next/image";

// Import image langsung
import specificationImage from "/coconut_sugar_spec1.webp";

const specifications = [
  {
    title: "Product Type",
    value: "Palm Sugar / Coconut Sugar",
  },
  {
    title: "Form",
    value: "Granule, Powder, Liquid",
  },
  {
    title: "Color",
    value: "Light Brown to Dark Brown",
  },
  {
    title: "Taste",
    value: "Natural Sweet Caramel Flavor",
  },
  {
    title: "Moisture",
    value: "< 3%",
  },
  {
    title: "Packaging",
    value: "25kg Sack / 1L–20L Jerrycan",
  },
  {
    title: "Shelf Life",
    value: "12–24 Months",
  },
  {
    title: "Origin",
    value: "Indonesia",
  },
];

export default function ProductSpecificationSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            Product Specification
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Export Quality Specification
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            Carefully prepared to meet international
            quality standards for global buyers and
            wholesale markets.
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2">
          {/* LEFT IMAGE */}
          <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
            <Image
              src="/coconut_sugar_spec1.webp"
              alt="Palm Sugar Product Specification"
              width={600}
              height={600}
            />

            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md">
              <p className="text-sm text-slate-500">
                Premium Export Product
              </p>

              <h3 className="font-semibold text-slate-900">
                Indonesian Palm & Coconut Sugar
              </h3>
            </div>
          </div>

          {/* RIGHT SPECIFICATION */}
          <div>
            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-[#faf8f5]">
              {specifications.map((item, index) => (
                <div
                  key={index}
                  className={`grid gap-3 px-8 py-6 md:grid-cols-2 ${
                    index !== specifications.length - 1
                      ? "border-b border-slate-200"
                      : ""
                  }`}
                >
                  <div className="font-semibold text-slate-900">
                    {item.title}
                  </div>

                  <div className="text-slate-600">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

          </div>
          

        </div>
                    {/* Bottom Note */}
            <div className="mt-6 rounded-[28px] bg-amber-50 p-6">
              <h4 className="font-semibold text-slate-900">
                Need Custom Specification?
              </h4>

              <p className="mt-2 text-slate-600">
                We can adjust packaging and product
                specifications according to your market
                requirements.
              </p>
            </div>
      </div>
    </section>
  );
}