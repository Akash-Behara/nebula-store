import type { Product } from "@/types/product";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface Props {
  products: Product[];
}

export function Home({ products }: Props) {
  return (
    <div className="bg-gradient-to-br from-stone-50 via-neutral-50 to-amber-50 min-h-screen">
      {/* HERO */}

      <section className="px-10 pt-24 pb-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-semibold leading-tight text-slate-900">
              Thoughtfully Curated <br />
              <span className="text-emerald-700">Everyday Technology</span>
            </h1>

            <p className="text-slate-600 max-w-md">
              Premium devices from trusted sellers. Designed for comfort,
              quality, and clarity.
            </p>

            <Link
              to="#products"
              className="inline-flex items-center gap-2 bg-emerald-700 text-white px-6 py-3 rounded-lg shadow hover:bg-emerald-600 transition"
            >
              Explore Collection →
            </Link>
          </div>

          <motion.img
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* PRODUCTS */}

      <section id="products" className="px-10 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-medium text-slate-800 mb-10">
            Featured Products
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition"
              >
                <div className="relative">
                  <img src={p.images[0]} className="h-56 w-full object-cover" />

                  <span className="absolute top-3 right-3 bg-white/80 backdrop-blur text-xs px-3 py-1 rounded-full">
                    ❤️ {p.likes}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-medium text-slate-900 text-lg">
                    {p.name}
                  </h3>

                  <p className="text-sm text-slate-500 line-clamp-2">
                    {p.description}
                  </p>

                  <div className="flex justify-between items-center pt-3">
                    <span className="text-emerald-700 font-semibold text-lg">
                      ₹{p.price}
                    </span>

                    <Link
                      to={`/product/${p.id}`}
                      className="text-sm px-4 py-2 rounded-full border border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white transition"
                    >
                      View
                    </Link>
                  </div>

                  <div className="text-xs text-slate-400 pt-2">
                    Seller · {p.seller.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
