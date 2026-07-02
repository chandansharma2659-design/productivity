import { SparklesIcon } from "lucide-react";
import { Link } from "react-router";
import hero from "../assets/hero.png";
import { useProducts } from "../hooks/useProducts";
import LoadingSpinner from "../components/LoadingSpinner";

function HomePage() {
  const { data: products = [], isLoading, isError } = useProducts();

  return (
    <div className="space-y-10">
      <div className="hero bg-linear-to- from-base-200 via-base-200 to-base-200 rounded-box overflow-hidden">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10 py-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-110" />
            <img src={hero} alt="creator" className="relative h-64 lg:h-72 rounded-2xl shadow-2xl" />
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Share your <span className="text-primary">product</span>
              </h1>
              <p className="py-4 text-base-content/60">
                upload discover and connect with creator
              </p>
              <Link to="/create" className="btn btn-primary">
                <SparklesIcon className="size-4" />
                start Selling
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Latest products</h2>
          <span className="text-sm text-base-content/60">{products.length} items</span>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : isError ? (
          <div className="alert alert-error">Failed to load products.</div>
        ) : products.length === 0 ? (
          <div className="card bg-base-300 p-8 text-center text-base-content/70">
            No products yet. Be the first to create one.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product: any) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="card bg-base-300 shadow-xl overflow-hidden hover:shadow-2xl transition"
              >
                <figure className="h-48">
                  <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body">
                  <h3 className="card-title">{product.title}</h3>
                  <p className="text-sm text-base-content/70">{product.description}</p>
                  <div className="card-actions justify-between mt-3">
                    <span className="text-xs text-base-content/60">
                      by {product.user?.name || "creator"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;