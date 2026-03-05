import { Link } from "react-router";
import { ArrowRight, Building2, Shield, Wrench, HardHat } from "lucide-react";

const categories = [
  {
    id: "shear-connectors",
    name: "Shear Connectors",
    description: "High-grade steel-concrete composite connectors",
    image: "https://images.unsplash.com/photo-1761973673877-3139d1eae106?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGNvbm5lY3RvciUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzcxODg3NTczfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Wrench
  },
  {
    id: "structural-bolts",
    name: "Structural Bolts",
    description: "Industrial-grade fastening solutions",
    image: "https://images.unsplash.com/photo-1730971330002-bd46a4cb3ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGJvbHQlMjBpbmR1c3RyaWFsJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3MTg4OTcxMHww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Shield
  },
  {
    id: "anchoring-systems",
    name: "Anchoring Systems",
    description: "Reliable foundation and structural anchoring",
    image: "https://images.unsplash.com/photo-1515100665905-d66c4dea74ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzcxODg3NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Building2
  },
  {
    id: "steel-components",
    name: "Steel Components",
    description: "Premium structural steel materials",
    image: "https://images.unsplash.com/photo-1759847527374-5b79f6afb28a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBlcXVpcG1lbnQlMjBtYWNoaW5lcnl8ZW58MXx8fHwxNzcxNzg1NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: HardHat
  }
];

const featuredProducts = [
  {
    id: 1,
    name: "Shear Connector Type A",
    category: "Shear Connectors",
    specifications: "19-22mm, ASTM A108",
    image: "https://images.unsplash.com/photo-1761973673877-3139d1eae106?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGNvbm5lY3RvciUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzcxODg3NTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Heavy Duty Structural Bolt",
    category: "Structural Bolts",
    specifications: "M20-M30, Grade 8.8",
    image: "https://images.unsplash.com/photo-1730971330002-bd46a4cb3ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGJvbHQlMjBpbmR1c3RyaWFsJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3MTg4OTcxMHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Foundation Anchor System",
    category: "Anchoring Systems",
    specifications: "50-100mm depth, ISO certified",
    image: "https://images.unsplash.com/photo-1515100665905-d66c4dea74ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzcxODg3NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "I-Beam Steel Profile",
    category: "Steel Components",
    specifications: "SS400, Various sizes",
    image: "https://images.unsplash.com/photo-1759847527374-5b79f6afb28a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBlcXVpcG1lbnQlMjBtYWNoaW5lcnl8ZW58MXx8fHwxNzcxNzg1NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function ConstructionCatalog() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero Banner */}
      <section className="relative h-[500px] overflow-hidden bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1515100665905-d66c4dea74ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzcxODg3NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Construction"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full container mx-auto px-6 flex items-center">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              <HardHat className="w-4 h-4" />
              B2B Solutions
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Building the Future with Quality Components
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Solusi komponen konstruksi berkualitas tinggi untuk proyek infrastruktur Anda
            </p>
            <button className="px-8 py-4 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-medium transition-colors shadow-xl">
              View Product Categories
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Our Solutions</h2>
            <p className="text-xl text-gray-600">
              Komponen konstruksi berkualitas untuk berbagai kebutuhan proyek
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-200 hover:border-[#ff751f]"
                >
                  <div className="relative h-48 bg-gradient-to-br from-blue-900 to-blue-800 overflow-hidden">
                    <div className="absolute inset-0 opacity-40">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="relative h-full flex items-center justify-center">
                      <Icon className="w-16 h-16 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-blue-900 mb-2 group-hover:text-[#ff751f] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <button className="text-[#ff751f] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                      Explore Products
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">Featured Products</h2>
          <div className="space-y-4">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/construction/product/${product.id}`}
                className="flex gap-6 p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all border border-gray-200 hover:border-[#ff751f] group"
              >
                <div className="w-32 h-32 flex-shrink-0 bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full object-contain opacity-80"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-sm font-medium rounded mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-xl font-bold text-blue-900 mb-2 group-hover:text-[#ff751f] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.specifications}</p>
                  <span className="text-[#ff751f] font-medium inline-flex items-center gap-2">
                    View Specifications
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Inquiry Banner */}
      <section className="py-16 bg-gradient-to-r from-[#ff751f] to-[#ff9d5c]">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Need a Custom Quote for Large Projects?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Tim engineering kami siap membantu Anda dengan konsultasi teknis dan penawaran khusus untuk proyek skala besar
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-[#ff751f] hover:bg-gray-100 rounded-lg font-medium transition-colors shadow-xl">
              Contact Engineering Team
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-lg font-medium transition-colors">
              Download Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
