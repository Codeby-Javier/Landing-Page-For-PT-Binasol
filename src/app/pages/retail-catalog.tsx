import { useState } from "react";
import { Link } from "react-router";
import { ShoppingCart, Search } from "lucide-react";
import { getProductsByCategory } from "../data/products";

const categories = [
  { id: "fragrance", name: "Fragrance", icon: "🌸" },
  { id: "medical", name: "Alat Medis", icon: "🏥" },
  { id: "fitness", name: "Alat Kebugaran", icon: "💪" },
  { id: "consumer", name: "Usaha Kecantikan", icon: "🛍️" }
];

export function RetailCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = getProductsByCategory(selectedCategory);

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Banner */}
      <section className="relative h-[400px] bg-gradient-to-r from-[#ff751f] to-[#ff9d5c] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="relative h-full container mx-auto px-6 flex items-center">
          <div className="max-w-2xl text-white">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              New Collection 2026
            </span>
            <h1 className="text-5xl font-bold mb-4">
              Luxury Fragrance Collection
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Temukan koleksi eksklusif parfum dan essential oil premium kami
            </p>
            <button className="px-8 py-4 bg-white text-[#ff751f] hover:bg-gray-100 rounded-lg font-medium transition-colors shadow-xl">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-8 rounded-2xl transition-all ${
                  selectedCategory === category.id
                    ? "bg-[#ff751f] text-white shadow-xl scale-105"
                    : "bg-white text-gray-700 hover:shadow-lg hover:scale-102"
                }`}
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <div className="text-lg font-medium">{category.name}</div>
              </button>
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#ff751f] text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Show All Products
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-blue-900">Best Sellers</h2>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#ff751f] transition-colors">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/retail/product/${product.id}`}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all hover:border-[#ff751f]"
              >
                <div className="relative aspect-square bg-gradient-to-br from-blue-50 to-orange-50 p-6 flex items-center justify-center">
                  {(product.originalPrice > 0 && product.price < product.originalPrice) && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full object-contain drop-shadow-xl group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 group-hover:text-[#ff751f] transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-[#ff751f]">
                      Rp {product.price.toLocaleString('id-ID')}
                    </span>
                    {product.originalPrice > 0 && (
                      <span className="text-sm text-gray-400 line-through">
                        Rp {product.originalPrice.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>
                  <button className="w-full py-2 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Tidak ada produk ditemukan</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
