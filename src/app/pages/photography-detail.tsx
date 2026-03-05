import { useState } from "react";
import { Download, FileText, Mail, Phone, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useParams, Link } from "react-router";

interface ServiceSpec {
  feature: string;
  description: string;
}

interface PhotographyService {
  id: number;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  specifications: ServiceSpec[];
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  images: string[];
  deliverables: string[];
  turnaround: string;
}

const services: Record<number, PhotographyService> = {
  1: {
    id: 1,
    title: "Product Photography - Basic",
    category: "Produk",
    description: "Fotografi produk dengan latar putih standar, 20 foto hasil edit",
    fullDescription: "Paket fotografi produk dasar kami menyediakan dokumentasi profesional untuk produk Anda dengan latar putih bersih yang meminimalkan distraksi. Sempurna untuk katalog online, marketplace, dan media sosial.",
    specifications: [
      { feature: "Jumlah Produk", description: "Hingga 5 produk" },
      { feature: "Foto Hasil Edit", description: "20 foto berkualitas tinggi" },
      { feature: "Latar Belakang", description: "Putih standar" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Format File", description: "JPG, PNG, RAW" },
      { feature: "Waktu Pengerjaan", description: "5-7 hari kerja" }
    ],
    price: 2500000,
    originalPrice: 3000000,
    rating: 4.9,
    reviews: 45,
    images: [
      "https://placehold.co/800x600/6366f1/ffffff?text=Product+Photo+1",
      "https://placehold.co/800x600/6366f1/ffffff?text=Product+Photo+2",
      "https://placehold.co/800x600/6366f1/ffffff?text=Product+Photo+3"
    ],
    deliverables: [
      "20 foto produk hasil edit profesional",
      "File digital dalam berbagai format",
      "Konsultasi styling produk",
      "Revisi hingga 2 kali"
    ],
    turnaround: "5-7 hari kerja"
  },
  2: {
    id: 2,
    title: "Product Photography - Premium",
    category: "Produk",
    description: "Fotografi produk dengan berbagai latar, styling profesional, 50 foto hasil edit",
    fullDescription: "Paket premium kami menawarkan pengalaman fotografi produk yang komprehensif dengan berbagai latar belakang, styling profesional, dan editing tingkat lanjut untuk hasil maksimal.",
    specifications: [
      { feature: "Jumlah Produk", description: "Hingga 10 produk" },
      { feature: "Foto Hasil Edit", description: "50 foto berkualitas tinggi" },
      { feature: "Latar Belakang", description: "Putih, warna, dan tekstur" },
      { feature: "Styling", description: "Profesional dengan props" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Waktu Pengerjaan", description: "10-14 hari kerja" }
    ],
    price: 5000000,
    originalPrice: 6000000,
    rating: 5.0,
    reviews: 67,
    images: [
      "https://placehold.co/800x600/8b5cf6/ffffff?text=Premium+Photo+1",
      "https://placehold.co/800x600/8b5cf6/ffffff?text=Premium+Photo+2",
      "https://placehold.co/800x600/8b5cf6/ffffff?text=Premium+Photo+3"
    ],
    deliverables: [
      "50 foto produk hasil edit profesional",
      "Berbagai variasi latar belakang",
      "Styling dan prop profesional",
      "File digital dalam berbagai format",
      "Konsultasi kreatif mendalam",
      "Revisi hingga 3 kali"
    ],
    turnaround: "10-14 hari kerja"
  },
  3: {
    id: 3,
    title: "Lifestyle Photography",
    category: "Lifestyle",
    description: "Fotografi gaya hidup untuk brand dan kampanye marketing",
    fullDescription: "Layanan fotografi lifestyle kami menangkap momen autentik yang mencerminkan nilai brand Anda. Sempurna untuk kampanye marketing, media sosial, dan konten editorial.",
    specifications: [
      { feature: "Durasi Sesi", description: "4-8 jam" },
      { feature: "Foto Hasil Edit", description: "30-50 foto berkualitas tinggi" },
      { feature: "Lokasi", description: "Indoor/Outdoor sesuai konsep" },
      { feature: "Styling", description: "Konsultasi styling profesional" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Waktu Pengerjaan", description: "7-10 hari kerja" }
    ],
    price: 7500000,
    originalPrice: 9000000,
    rating: 4.8,
    reviews: 32,
    images: [
      "https://placehold.co/800x600/a855f7/ffffff?text=Lifestyle+Photo+1",
      "https://placehold.co/800x600/a855f7/ffffff?text=Lifestyle+Photo+2",
      "https://placehold.co/800x600/a855f7/ffffff?text=Lifestyle+Photo+3"
    ],
    deliverables: [
      "30-50 foto lifestyle hasil edit profesional",
      "Konsultasi konsep dan styling",
      "File digital dalam berbagai format",
      "Revisi hingga 2 kali"
    ],
    turnaround: "7-10 hari kerja"
  },
  4: {
    id: 4,
    title: "Corporate Photography",
    category: "Korporat",
    description: "Fotografi korporat untuk profil perusahaan dan dokumentasi acara",
    fullDescription: "Layanan fotografi korporat kami menyediakan dokumentasi profesional untuk kebutuhan bisnis Anda, mulai dari foto profil karyawan hingga dokumentasi acara perusahaan.",
    specifications: [
      { feature: "Durasi Sesi", description: "Full day (8 jam)" },
      { feature: "Foto Hasil Edit", description: "50-100 foto berkualitas tinggi" },
      { feature: "Lokasi", description: "Kantor/Venue sesuai kebutuhan" },
      { feature: "Tim Fotografer", description: "1-2 fotografer profesional" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Waktu Pengerjaan", description: "10-14 hari kerja" }
    ],
    price: 10000000,
    originalPrice: 12000000,
    rating: 4.9,
    reviews: 28,
    images: [
      "https://placehold.co/800x600/c084fc/ffffff?text=Corporate+Photo+1",
      "https://placehold.co/800x600/c084fc/ffffff?text=Corporate+Photo+2",
      "https://placehold.co/800x600/c084fc/ffffff?text=Corporate+Photo+3"
    ],
    deliverables: [
      "50-100 foto korporat hasil edit profesional",
      "Dokumentasi lengkap acara/kegiatan",
      "File digital dalam berbagai format",
      "Revisi hingga 3 kali"
    ],
    turnaround: "10-14 hari kerja"
  },
  5: {
    id: 5,
    title: "Event Photography",
    category: "Event",
    description: "Dokumentasi acara profesional dengan tim fotografer berpengalaman",
    fullDescription: "Tim fotografer profesional kami siap mendokumentasikan setiap momen penting acara Anda dengan kualitas terbaik. Dari pernikahan hingga konferensi, kami tangani semuanya.",
    specifications: [
      { feature: "Durasi Sesi", description: "Full day (8-12 jam)" },
      { feature: "Foto Hasil Edit", description: "100-200 foto berkualitas tinggi" },
      { feature: "Tim Fotografer", description: "2-3 fotografer profesional" },
      { feature: "Lokasi", description: "Venue acara Anda" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Waktu Pengerjaan", description: "14-21 hari kerja" }
    ],
    price: 12500000,
    originalPrice: 15000000,
    rating: 5.0,
    reviews: 54,
    images: [
      "https://placehold.co/800x600/d8b4fe/ffffff?text=Event+Photo+1",
      "https://placehold.co/800x600/d8b4fe/ffffff?text=Event+Photo+2",
      "https://placehold.co/800x600/d8b4fe/ffffff?text=Event+Photo+3"
    ],
    deliverables: [
      "100-200 foto event hasil edit profesional",
      "Tim fotografer berpengalaman",
      "File digital dalam berbagai format",
      "Album digital dan cetak tersedia",
      "Revisi hingga 3 kali"
    ],
    turnaround: "14-21 hari kerja"
  },
  6: {
    id: 6,
    title: "360 Product Photography",
    category: "Produk",
    description: "Fotografi 360 derajat untuk pengalaman interaktif produk",
    fullDescription: "Teknologi fotografi 360 derajat kami memberikan pengalaman interaktif yang memukau untuk produk Anda. Sempurna untuk e-commerce dan presentasi produk digital.",
    specifications: [
      { feature: "Jumlah Produk", description: "Hingga 3 produk" },
      { feature: "Rotasi 360°", description: "Lengkap dengan semua sudut" },
      { feature: "Foto per Produk", description: "72-144 foto (setiap 5° atau 2.5°)" },
      { feature: "Resolusi", description: "4000x3000 px (300 DPI)" },
      { feature: "Format Output", description: "HTML5, MP4, GIF" },
      { feature: "Waktu Pengerjaan", description: "7-10 hari kerja" }
    ],
    price: 8000000,
    originalPrice: 10000000,
    rating: 4.7,
    reviews: 19,
    images: [
      "https://placehold.co/800x600/e9d5ff/333333?text=360+Photo+1",
      "https://placehold.co/800x600/e9d5ff/333333?text=360+Photo+2",
      "https://placehold.co/800x600/e9d5ff/333333?text=360+Photo+3"
    ],
    deliverables: [
      "Rotasi 360° untuk setiap produk",
      "Multiple format output (HTML5, MP4, GIF)",
      "Integrasi mudah ke website/e-commerce",
      "File digital dalam berbagai format",
      "Revisi hingga 2 kali"
    ],
    turnaround: "7-10 hari kerja"
  }
};

export function PhotographyDetail() {
  const { id } = useParams<{ id: string }>();
  const serviceId = id ? parseInt(id) : 1;
  const service = services[serviceId];

  const [currentImage, setCurrentImage] = useState(0);

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-purple-900">Layanan tidak ditemukan</h2>
          <Link to="/photography" className="text-purple-600 mt-4 inline-block">Kembali ke Katalog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-[#ff751f] text-white text-sm font-medium rounded">
              {service.category}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded">
              Layanan Profesional
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-2">{service.title}</h1>
          <p className="text-purple-100 text-lg">
            Dokumentasi berkualitas tinggi untuk kebutuhan bisnis Anda
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Gallery */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center mb-6 relative overflow-hidden">
                <img
                  src={service.images[currentImage]}
                  alt={service.title}
                  className="max-h-full object-contain"
                />
                <button className="absolute top-1/2 left-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <ChevronLeft className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev - 1 + service.images.length) % service.images.length)} />
                </button>
                <button className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <ChevronRight className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev + 1) % service.images.length)} />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {service.images.map((image, index) => (
                  <div
                    key={index}
                    className={`aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      currentImage === index ? "border-purple-600" : "border-gray-200"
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

            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-purple-900 mb-4">Tentang Layanan Ini</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.fullDescription}
              </p>

              <h3 className="text-lg font-bold text-purple-900 mb-4">Yang Anda Dapatkan:</h3>
              <ul className="space-y-3">
                {service.deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
              <div className="mb-6">
                <div className="text-sm text-purple-100 mb-2">Harga Paket</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">Rp {(service.price / 1000000).toFixed(1)}M</span>
                  <span className="text-purple-200 line-through">Rp {(service.originalPrice / 1000000).toFixed(1)}M</span>
                </div>
                <div className="text-purple-100 text-sm mt-2">
                  Hemat Rp {((service.originalPrice - service.price) / 1000000).toFixed(1)}M
                </div>
              </div>

              <div className="mb-6 pb-6 border-b border-purple-400">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-yellow-300">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-purple-100">
                  {service.rating} dari 5 ({service.reviews} ulasan)
                </div>
              </div>

              <button className="w-full py-3 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mb-3">
                <Mail className="w-4 h-4" />
                Pesan Sekarang
              </button>
              <div className="flex items-center gap-3 text-sm text-purple-100">
                <Phone className="w-4 h-4" />
                <span>+62 21 1234 5678</span>
              </div>
            </div>

            {/* Turnaround Time */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-purple-900 mb-4">Informasi Pengerjaan</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Waktu Pengerjaan</div>
                  <div className="text-lg font-bold text-purple-600">{service.turnaround}</div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-2">Proses Pengerjaan:</div>
                  <ol className="space-y-2 text-sm text-gray-600">
                    <li>1. Konsultasi & Persiapan</li>
                    <li>2. Sesi Fotografi</li>
                    <li>3. Editing & Retouching</li>
                    <li>4. Revisi & Finalisasi</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-purple-900 mb-4">Dokumen Pendukung</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-900 group-hover:text-purple-900">
                      Portfolio Kami
                    </div>
                    <div className="text-xs text-gray-500">PDF • 3.2 MB</div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-purple-900" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Spesifikasi Layanan</h2>
            <p className="text-purple-100 mt-1">Detail lengkap paket fotografi</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Fitur
                  </th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900 uppercase tracking-wider">
                    Deskripsi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {service.specifications.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-8 py-4 font-medium text-gray-900">
                      {spec.feature}
                    </td>
                    <td className="px-8 py-4 text-gray-600">
                      {spec.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Siap untuk Memulai?</h3>
          <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
            Hubungi tim kami untuk konsultasi gratis dan diskusi kebutuhan fotografi Anda.
          </p>
          <button className="px-8 py-3 bg-[#ff751f] text-white hover:bg-[#e66a1c] rounded-lg font-medium transition-colors">
            Hubungi Kami Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
