export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <h3 className="text-2xl font-bold">
              IndoGlobal
            </h3>

            <p className="mt-5 text-white/70">
              Premium Indonesian palm sugar
              and coconut sugar supplier for
              global markets.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold">
              Quick Links
            </h4>

            <div className="mt-5 space-y-3 text-white/70">
              <p>About Us</p>
              <p>Products</p>
              <p>Packaging</p>
              <p>Contact</p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold">
              Products
            </h4>

            <div className="mt-5 space-y-3 text-white/70">
              <p>Palm Sugar</p>
              <p>Coconut Sugar</p>
              <p>Liquid Sugar</p>
              <p>Granule Sugar</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold">
              Contact
            </h4>

            <div className="mt-5 space-y-3 text-white/70">
              <p>Kalisari Street, Jakarta, Indonesia</p>
              <p>chandradayaindonesia@gmail.com</p>
              <p>+62 852-1688-8614</p>
              <p>+62 857-7722-449</p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-white/50">
          © 2026 IndoGlobal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}