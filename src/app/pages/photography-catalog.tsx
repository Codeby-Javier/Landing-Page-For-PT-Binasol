import { useState } from "react";
import { Camera, Search } from "lucide-react";
import { Link } from "react-router";

interface PhotographyService {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
}

const services: PhotographyService[] = [
  {
    id: 1,
    title: "Product Photography - Basic",
    category: "Produk",
    description: "Fotografi produk dengan latar putih standar, 20 foto hasil edit",
    image: "https://placehold.co/500x300/6366f1/ffffff?text=Product+Photography+Basic",
    price: 2500000,
    rating: 4.9,
    reviews: 45
  },
  {
    id: 2,
    title: "Product Photography - Premium",
    category: "Produk",
    description: "Fotografi produk dengan berbagai latar, styling profesional, 50 foto hasil edit",
    image: "https://placehold.co/500x300/8b5cf6/ffffff?text=Product+Photography+Premium",
    price: 5000000,
    rating: 5.0,
    reviews: 67
  },
  {
    id: 3,
    title: "Lifestyle Photography",
    category: "Lifestyle",
    description: "Fotografi gaya hidup untuk brand dan kampanye marketing",
    image: "https://placehold.co/500x300/a855f7/ffffff?text=Lifestyle+Photography",
    price: 7500000,
    rating: 4.8,
    reviews: 32
  },
  {
    id: 4,
    title: "Corporate Photography",
    category: "Korporat",
    description: "Fotografi korporat untuk profil perusahaan dan dokumentasi acara",
    image: "https://placehold.co/500x300/c084fc/ffffff?text=Corporate+Photography",
    price: 10000000,
    rating: 4.9,
    reviews: 28
  },
  {
    id: 5,
    title: "Event Photography",
    category: "Event",
    description: "Dokumentasi acara profesional dengan tim fotografer berpengalaman",
    image: "https://placehold.co/500x300/d8b4fe/ffffff?text=Event+Photography",
    price: 12500000,
    rating: 5.0,
    reviews: 54
  },
  {
    id: 6,
    title: "360 Product Photography",
    category: "Produk",
    description: "Fotografi 360 derajat untuk pengalaman interaktif produk",
    image: "https://placehold.co/500x300/e9d5ff/333333?text=360+Product+Photography",
    price: 8000000,
    rating: 4.7,
    reviews: 19
  }
];

const categories = ["Semua", "Produk", "Lifestyle", "Korporat", "Event"];

export function PhotographyCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === "Semua" || service.category === selectedCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <Camera className="w-8 h-8" />
            <span className="text-lg font-semibold">Jasa Fotografi Profesional</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Dokumentasi Berkualitas Tinggi</h1>
          <p className="text-purple-100 text-lg">
            Layanan fotografi profesional untuk kebutuhan bisnis dan kreatif Anda
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari layanan fotografi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-purple-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredServices.map(service => (
            <Link
              key={service.id}
              to={`/photography/service/${service.id}`}
              className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden border border-gray-200"
            >
              <div className="relative overflow-hidden h-64 bg-gray-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {service.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {service.rating} ({service.reviews})
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-2xl font-bold text-purple-600">
                    Rp {(service.price / 1000000).toFixed(1)}M
                  </div>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                    Pesan
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Tidak ada layanan ditemukan</h3>
            <p className="text-gray-600">Coba ubah filter atau pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  );
}
