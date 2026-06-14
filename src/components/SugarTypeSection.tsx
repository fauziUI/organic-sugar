import Image from "next/image";

export default function SugarTypesSection() {
  return (
    <section
      id="products"
      className="bg-[#faf8f5] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-amber-600">
            Our Products
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Coconut Sugar & Palm Sugar
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            We provide premium Indonesian natural sweeteners
            in two varieties: palm sugar and coconut sugar,
            each offering unique taste, aroma, and usage.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <h3 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Understand The Difference
            </h3>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Although both are natural sweeteners from
              Indonesia, palm sugar and coconut sugar
              have distinct characteristics in flavor,
              aroma, color, and application.
            </p>

            <div className="mt-8 space-y-6">
              {/* Coconut Sugar */}
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-yellow-500" />

                  <h4 className="text-xl font-bold text-slate-900">
                    Coconut Sugar
                  </h4>
                </div>

                <p className="mt-3 text-slate-600">
                  Milder sweetness with lighter color
                  and smoother taste profile, widely
                  used in healthy products and beverages.
                </p>
              </div>

              {/* Palm Sugar */}
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full bg-amber-700" />

                  <h4 className="text-xl font-bold text-slate-900">
                    Palm Sugar
                  </h4>
                </div>

                <p className="mt-3 text-slate-600">
                  Strong caramel flavor, darker color,
                  richer aroma, and ideal for premium
                  sauces, desserts, and specialty foods.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative overflow-hidden rounded-[32px] shadow-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src="/coconut_sugar_vs_palm_sugar.webp"
                alt="Palm Sugar and Coconut Sugar Comparison"
                fill
                className="object-cover"
              />
            </div>

            {/* Labels on image */}
            <div className="absolute bottom-5 left-5 right-5 flex justify-between">
              {/* Coconut Sugar */}
              <div className="rounded-2xl bg-black/60 w-48 text-center py-3 text-white backdrop-blur-md">
                <p className="text-sm text-white/70">
                  Mild & Smooth Sweetness
                </p>
                <h4 className="font-semibold">
                  Coconut Sugar
                </h4>
              </div>
            
              {/* Palm Sugar */}
              <div className="rounded-2xl bg-black/60 w-48 text-center py-3 text-white backdrop-blur-md">
                <p className="text-sm text-white/70">
                  Darker & Rich Flavor
                </p>
                <h4 className="font-semibold">
                  Palm Sugar
                </h4>
              </div>


            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-20 overflow-hidden rounded-[32px] bg-white shadow-lg">
          <div className="border-b p-8">
            <h3 className="text-3xl font-bold text-slate-900">
              Product Comparison
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-5 text-left">
                    Characteristic
                  </th>
                  <th className="p-5 text-left">
                    Palm Sugar
                  </th>
                  <th className="p-5 text-left">
                    Coconut Sugar
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="p-5 font-medium">
                    Source
                  </td>
                  <td className="p-5">
                    Arenga Palm Sap
                  </td>
                  <td className="p-5">
                    Coconut Blossom Nectar
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="p-5 font-medium">
                    Flavor
                  </td>
                  <td className="p-5">
                    Strong caramel
                  </td>
                  <td className="p-5">
                    Mild sweetness
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="p-5 font-medium">
                    Color
                  </td>
                  <td className="p-5">
                    Dark brown
                  </td>
                  <td className="p-5">
                    Light brown
                  </td>
                </tr>

                <tr>
                  <td className="p-5 font-medium">
                    Best For
                  </td>
                  <td className="p-5">
                    Sauce, dessert, premium foods
                  </td>
                  <td className="p-5">
                    Healthy sweetener, beverage
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}