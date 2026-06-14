import Image from "next/image";

export default function PackagingSection() {
  return (
    <section 
      id="packaging"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            Packaging Options
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Flexible Packaging Solutions
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            Available in powder/granule and liquid forms
            with export-ready packaging for wholesalers,
            manufacturers, and distributors.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Powder */}
          <div className="rounded-[32px] bg-[#faf8f5] p-8">
            <div className="relative mb-6 h-[300px] overflow-hidden rounded-3xl">
              <Image
                src="/granule_sugar.webp"
                alt="Granule Sugar"
                fill
                className="object-cover"
              />
            </div>

            <h3 className="text-3xl font-bold">
              Granule / Powder Sugar
            </h3>

            <p className="mt-4 text-slate-600">
              Available in fine powder or granule texture,
              suitable for industrial food manufacturing,
              beverages, and bakery applications.
            </p>

            <div className="mt-6 rounded-2xl bg-white p-5">
              <p className="font-semibold">
                Packaging:
              </p>

              <p className="mt-2 text-slate-600">
                Export sack 25 kg
              </p>
            </div>
          </div>

          {/* Liquid */}
          <div className="rounded-[32px] bg-[#faf8f5] p-8">
            <div className="relative mb-6 h-[300px] overflow-hidden rounded-3xl">
              <Image
                src="/liquid_sugar.webp"
                alt="Liquid Sugar"
                fill
                className="object-cover"
              />
            </div>

            <h3 className="text-3xl font-bold">
              Liquid Palm Sugar
            </h3>

            <p className="mt-4 text-slate-600">
              Premium liquid sugar with natural sweetness,
              perfect for beverage, food service,
              sauces, and industrial use.
            </p>

            <div className="mt-6 rounded-2xl bg-white p-5">
              <p className="font-semibold">
                Available Packaging:
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {["1L", "5L", "10L", "15L", "20L"].map(
                  (size) => (
                    <div
                      key={size}
                      className="rounded-full bg-amber-100 px-5 py-2 font-semibold text-amber-700"
                    >
                      {size}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}