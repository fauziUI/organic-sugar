import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/coconut_sugar.webp"
        alt="Hero coconut sugar"
        fill={true}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl text-white">
            {/* Badge */}
            <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              Trusted Indonesian Export Supplier
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Export Premium
              <span className="block text-amber-300">
                Coconut & Palm Sugar
              </span>
              To Global Market
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base text-white/80 md:text-lg">
              We supply premium Indonesian coconut sugar for
              wholesalers, distributors, and importers worldwide.
              Available in powder and liquid form.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-xl bg-amber-500 px-7 py-4 font-semibold text-black transition hover:scale-105">
                Request Quotation
              </button>

              <button className="rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
                View Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}