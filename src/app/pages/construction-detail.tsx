import { useState } from "react";
import { Download, FileText, Mail, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useParams, Link } from "react-router";

// Product data for all categories
interface ProductSpec {
  property: string;
  value: string;
}

interface ProductData {
  id: number;
  name: string;
  category: string;
  description: string;
  specifications: ProductSpec[];
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  sizes: string[];
  images: string[];
}

// Import local asset images
const assetImages = {
  construction: new URL('../asset/Konstruksi.jpg', import.meta.url).href,
};

const products: Record<string, ProductData[]> = {
  construction: [
    {
      id: 1,
      name: "Shear Connector Type A",
      category: "Konstruksi",
      description: "Shear connectors are critical structural components used in composite construction to transfer horizontal shear forces between steel beams and concrete slabs. They ensure the two materials work together as a unified structural system, significantly improving the load-bearing capacity and structural integrity of buildings and bridges.",
      specifications: [
        { property: "Product Name", value: "Shear Connector Type A" },
        { property: "Material", value: "Mild Steel / Stainless Steel" },
        { property: "Grade", value: "ASTM A108" },
        { property: "Diameter", value: "19mm - 22mm" },
        { property: "Length", value: "100mm - 150mm" },
        { property: "Tensile Strength", value: "≥ 400 MPa" },
        { property: "Yield Strength", value: "≥ 240 MPa" },
        { property: "Surface Treatment", value: "Galvanized / Shot Blasted" },
        { property: "Certification", value: "ISO 9001:2015, SNI 07-0065-2002" },
        { property: "Application", value: "Steel-Concrete Composite Structures" }
      ],
      price: 75000,
      originalPrice: 85000,
      rating: 5.0,
      reviews: 45,
      sizes: ["19mm", "22mm"],
      images: [assetImages.construction, assetImages.construction, assetImages.construction]
    },
    {
      id: 2,
      name: "Heavy Duty Structural Bolt",
      category: "Konstruksi",
      description: "Industrial-grade fastening solutions for heavy-duty applications. High tensile strength and durability for demanding construction projects.",
      specifications: [
        { property: "Product Name", value: "Heavy Duty Structural Bolt" },
        { property: "Material", value: "Carbon Steel" },
        { property: "Grade", value: "8.8, 10.9, 12.9" },
        { property: "Diameter", value: "M20 - M36" },
        { property: "Length", value: "50mm - 300mm" },
        { property: "Tensile Strength", value: "800 - 1200 MPa" },
        { property: "Yield Strength", value: "640 - 960 MPa" },
        { property: "Surface Treatment", value: "Zinc Plated / Hot Dip Galvanized" },
        { property: "Certification", value: "ISO 898-1, SNI" },
        { property: "Application", value: "Structural Steel Connections" }
      ],
      price: 125000,
      originalPrice: 145000,
      rating: 4.9,
      reviews: 67,
      sizes: ["M20", "M24", "M30"],
      images: [assetImages.construction, assetImages.construction, assetImages.construction]
    }
  ]
};

export function Construction() {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id) : 1;
  
  // Find product across all categories
  let product: ProductData | null = null;
  for (const [key, productsList] of Object.entries(products)) {
    const found = productsList.find(p => p.id === productId);
    if (found) {
      product = found;
      break;
    }
  }

  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-blue-900">Product not found</h2>
          <Link to="/construction" className="text-[#ff751f] mt-4 inline-block">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-[#ff751f] text-white text-sm font-medium rounded">
              Industrial Grade
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded">
              B2B Product
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <p className="text-blue-100 text-lg">
            Professional Construction Components
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Product Gallery */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center mb-6 relative">
                <img
                  src={product.images[currentImage]}
                  alt={product.name}
                  className="max-h-full object-contain"
                />
                <button className="absolute top-1/2 left-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <ChevronLeft className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length)} />
                </button>
                <button className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <ChevronRight className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev + 1) % product.images.length)} />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      currentImage === index ? "border-[#ff751f]" : "border-gray-200"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Function & Usage */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Function & Usage</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-600 leading-relaxed mb-4">
                  {product.description}
                </p>
                <h3 className="text-lg font-bold text-blue-900 mb-3">Key Applications:</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Steel-concrete composite bridge decks</li>
                  <li>• High-rise building floor systems</li>
                  <li>• Industrial facility structural frameworks</li>
                  <li>• Parking structure composite beams</li>
                  <li>• Infrastructure rehabilitation projects</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Request a Quote</h3>
              <p className="text-blue-100 mb-6 text-sm">
                Our technical team will provide detailed pricing and consultation for your project requirements.
              </p>
              <button className="w-full py-3 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mb-3">
                <Mail className="w-4 h-4" />
                Contact Admin for Inquiry
              </button>
              <div className="flex items-center gap-3 text-sm text-blue-100">
                <Phone className="w-4 h-4" />
                <span>+62 21 1234 5678</span>
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Technical Resources</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-900 group-hover:text-blue-900">
                      Product Catalog
                    </div>
                    <div className="text-xs text-gray-500">PDF • 2.4 MB</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-blue-900" />
                </button>
                
                <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-900 group-hover:text-blue-900">
                      Technical Specifications
                    </div>
                    <div className="text-xs text-gray-500">PDF • 1.8 MB</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-blue-900" />
                </button>
                
                <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-900 group-hover:text-blue-900">
                      Test Certificate
                    </div>
                    <div className="text-xs text-gray-500">PDF • 856 KB</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-blue-900" />
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Certifications</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center font-bold text-blue-900">
                    ISO
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">ISO 9001:2015</div>
                    <div className="text-xs text-gray-500">Quality Management</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center font-bold text-green-900">
                    SNI
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">SNI 07-0065</div>
                    <div className="text-xs text-gray-500">Indonesian Standard</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Technical Specifications</h2>
            <p className="text-blue-100 mt-1">Detailed product specifications and standards</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Property
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {product.specifications.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-8 py-4 font-medium text-gray-900">
                      {spec.property}
                    </td>
                    <td className="px-8 py-4 text-gray-600">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#ff751f] to-[#ff9d5c] rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Need Custom Specifications?</h3>
          <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
            We offer custom manufacturing solutions for your specific project requirements. 
            Contact our engineering team for technical consultation and custom orders.
          </p>
          <button className="px-8 py-3 bg-white text-[#ff751f] hover:bg-gray-100 rounded-lg font-medium transition-colors">
            Schedule Technical Consultation
          </button>
        </div>
      </div>
    </div>
  );
}
