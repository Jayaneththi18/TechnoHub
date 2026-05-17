import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { useProducts } from "../context/ProductsContext.jsx";

const cats = [
  {
    name: "Keyboards",
    image:
      "https://images.unsplash.com/photo-1626958390898-162d3577f293?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Mice",
    image:
      "https://images.unsplash.com/photo-1629121291243-7b5e885cce9b?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Headsets",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=400&fit=crop",
  },
  {
    name: "Monitors",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=400&fit=crop",
  },
  {
    name: "Chairs",
    image:
      "https://plus.unsplash.com/premium_photo-1678112179122-50605ebc5697?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdhbWluZyUyMGNoYWlyc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Controllers",
    image:
      "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=500&h=400&fit=crop",
  },
  {
    name: "Storage",
    image:
      "https://images.unsplash.com/photo-1672923491001-3e58a608e418?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UmFtJTJDaGFyZHdhcmUlMjBzdG9yYWdlfGVufDB8fDB8fHww",
  },
  {
    name: "Gaming Components",
    image:
      "https://images.unsplash.com/photo-1636489953081-c4ebbd50fa3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdhbWluZyUyMGNvbXBvbmVudHN8ZW58MHx8MHx8fDA%3D",
  },
];

export default function Home() {
  const { products } = useProducts();
  const featured = products.slice(0, 4 );
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-white to-amber-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand bg-brand/10 px-3 py-1 rounded-full">
              New season drop
            </span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
              Gear up. <span className="text-brand">Outplay.</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-md">
              Premium gaming & computer accessories from the brands pros trust.
              Free shipping over $99.
            </p>
            <div className="mt-7 flex gap-3">
              <Link to="/products" className="btn-primary">
                Shop Now
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900"
              alt="Gaming setup"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Categories with real images */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">Shop by category</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {cats.map((c) => (
            <Link
              key={c.name}
              to={`/products?category=${c.name}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 aspect-[5/4] hover:border-brand transition"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white font-semibold text-lg drop-shadow">
                {c.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Featured products</h2>
          <Link
            to="/products"
            className="text-sm font-semibold text-brand hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-brand to-amber-500 p-10 md:p-14 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Build the rig you deserve
          </h2>
          <p className="mt-3 max-w-xl mx-auto opacity-90">
            From entry-level upgrades to tournament-grade gear — we’ve got every
            loadout covered.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex bg-white text-brand-dark font-semibold px-6 py-3 rounded-lg hover:bg-slate-100 transition"
          >
            Explore the catalog
          </Link>
        </div>
      </section>
    </div>
  );
}
