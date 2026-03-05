import React, { useState, useEffect } from 'react';
// Gunakan <a> untuk preview Figma yang lebih stabil, atau ganti ke "react-router-dom" jika di project asli
import { Film, ShoppingBag, HardHat, ArrowRight, Target, Users, TrendingUp, Award, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import PerfilmanImg from "../../asset/Perfilman.jpg";
import UsahaKecantikanImg from "../../asset/Usaha Kecantikan.jpg";
import KonstruksiImg from "../../asset/Konstruksi.jpg";
import JasaFotografiImg from "../../asset/Jasa Fotografi.jpg";

const teamMembers = [
  { name: "Adam", role: "CEO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
  { name: "Faris", role: "CTO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
  { name: "Syahid", role: "COO", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" },
  { name: "Farell", role: "Staff", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
  { name: "Moy", role: "Staff", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
  { name: "Noora", role: "Staff", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" }
];

const slides = [
  {
    id: 1,
    title: "The Last Chronicles",
    subtitle: "Produksi Film Terbaru PT Binasol - Tayang 2026",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop",
    link: "/film"
  },
  {
    id: 2,
    title: "Premium Fragrance Series",
    subtitle: "Aroma Mewah untuk Gaya Hidup Modern",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=2000&auto=format&fit=crop",
    link: "/retail"
  }
];
export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  // State baru untuk mengontrol buka/tutup info lengkap
  const [isExpanded, setIsExpanded] = useState(false);

  // Auto-play Carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section - Carousel */}
      <section className="relative h-[600px] w-full bg-gray-900 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent" />
            
            <div className="relative h-full container mx-auto px-6 flex flex-col justify-center text-white">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 max-w-2xl">
                {slide.title}
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-xl">
                {slide.subtitle}
              </p>
              <a 
                href={slide.link}
                className="w-fit px-8 py-3 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-bold transition-all"
              >
                LIHAT DETAIL
              </a>
            </div>
          </div>
        ))}
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-8 bg-[#ff751f]" : "w-2 bg-white/50"}`}
            />
          ))}
        </div>
      </section>
      
     {/* Division Selector Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900">Unit Bisnis Kami</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Film Card */}
            <a href="/film" className="group relative overflow-hidden rounded-2xl bg-gray-900 h-[450px] transition-all hover:-translate-y-2">
              <img src={PerfilmanImg} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" alt="Film" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <Film className="w-12 h-12 text-[#ff751f] mb-4" />
                <h3 className="text-2xl font-bold mb-2">Film & Series</h3>
                <p className="text-gray-200 mb-4 text-sm">Menghibur Indonesia dengan cerita berkualitas</p>
                <div className="flex items-center gap-2 text-[#ff751f] font-bold">Kunjungi Film <ArrowRight size={18}/></div>
              </div>
            </a>

            {/* Retail Card */}
            <a href="/retail" className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 h-[450px] transition-all hover:-translate-y-2 hover:shadow-xl">
              <img src={UsahaKecantikanImg} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-500" alt="Retail" />
              <div className="relative p-8 h-full flex flex-col justify-between">
                <div>
                  <ShoppingBag className="w-12 h-12 text-[#ff751f] mb-6" />
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">Retail & Consumer</h3>
                  <p className="text-gray-600">Produk berkualitas untuk gaya hidup modern Anda</p>
                </div>
                <div className="flex items-center gap-2 text-[#ff751f] font-bold">Belanja Sekarang <ArrowRight size={18}/></div>
              </div>
            </a>

            {/* Construction Card */}
            <a href="/construction" className="group relative overflow-hidden rounded-2xl bg-blue-900 h-[450px] transition-all hover:-translate-y-2">
              <img src={KonstruksiImg} className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-500" alt="Construction" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
              <div className="relative p-8 h-full flex flex-col justify-end text-white">
                <HardHat className="w-12 h-12 text-[#ff751f] mb-4" />
                <h3 className="text-2xl font-bold mb-2">Construction</h3>
                <p className="text-gray-200 mb-4 text-sm">Solusi kokoh untuk infrastruktur masa depan</p>
                <div className="flex items-center gap-2 text-[#ff751f] font-bold">Lihat Katalog <ArrowRight size={18}/></div>
              </div>
            </a>

            {/* Jasa Foto Produk Card */}
            <a href="/photography" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 h-[450px] transition-all hover:-translate-y-2 hover:shadow-xl">
              <img src={JasaFotografiImg} className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-500" alt="Photography" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-indigo-600/40" />
              <div className="relative p-8 h-full flex flex-col justify-end text-white">
                <Camera className="w-12 h-12 text-[#ff751f] mb-4" />
                <h3 className="text-2xl font-bold mb-2">Jasa Foto Produk</h3>
                <p className="text-white/90 mb-4 text-sm">Dokumentasi produk berkualitas profesional</p>
                <div className="flex items-center gap-2 text-[#ff751f] font-bold">Pesanan Sekarang <ArrowRight size={18}/></div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Recreated Canva Sections - WITH EXPANDABLE TEXT */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-[#ff751f] font-bold text-lg mb-2 uppercase tracking-widest">Tentang Kami</h2>
            <h3 className="text-4xl font-bold text-blue-900 mb-6 leading-tight">Melangkah Maju <br/>Bersama Binasol</h3>
            
            <div className="text-gray-600 leading-relaxed mb-6">
              <p>BINASOL memfokuskan diri dalam pelayanan produk dan jasa Shear Connector berkualitas tinggi dengan standar SNI dan Internasional.</p>
              
              {/* Teks tambahan yang disembunyikan/dimunculkan */}
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isExpanded ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="mb-4">
                  Seiring dengan perkembangan zaman, Binasol tidak hanya berfokus pada infrastruktur fisik, tetapi juga memperluas jangkauan ke industri kreatif dan retail. Kami percaya bahwa pondasi yang kuat tidak hanya dibangun dengan beton dan baja, melainkan juga dengan inovasi tanpa henti.
                </p>
                <p>
                  Dengan tim profesional dan berpengalaman di bidangnya, kami berkomitmen untuk terus menghadirkan produk dan layanan premium yang dapat meningkatkan kualitas hidup dan memajukan perekonomian Indonesia.
                </p>
              </div>
            </div>

            {/* Tombol yang berubah tulisan sesuai state isExpanded */}
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="bg-[#ff751f] hover:bg-[#e66a1c] transition-colors text-white px-8 py-3 rounded font-bold"
            >
              {isExpanded ? "TUTUP INFO" : "INFO LENGKAP"}
            </button>
          </div>
          
          <div className="rounded-2xl overflow-hidden shadow-2xl sticky top-24">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" alt="Office" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>



      {/* Organization Structure Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-2">
              <span className="text-[#ff751f]">Struktur</span>{" "}
              <span className="text-blue-900">Organisasi Perusahaan</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#ff751f] to-transparent p-3 rounded-b-lg">
                    <div className="text-white font-bold">{member.name}</div>
                  </div>
                </div>
                <div className="bg-[#ff751f] text-white py-2 rounded-lg font-medium">
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Visi dan Misi</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="relative">
              <div className="flex items-center justify-center mb-8">
                <div className="px-8 py-3 bg-[#ff751f] text-white text-xl font-bold rounded-full">
                  VISI
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4 p-6 bg-gradient-to-r from-[#ff751f]/10 to-transparent rounded-xl border-l-4 border-[#ff751f]">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Menjadi perusahaan terdepan di Indonesia yang menghadirkan inovasi di setiap sektor bisnis
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gradient-to-r from-[#ff751f]/10 to-transparent rounded-xl border-l-4 border-[#ff751f]">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Membangun kredibilitas bisnis yang kuat dan terpercaya untuk kesejahteraan bersama
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gradient-to-r from-[#ff751f]/10 to-transparent rounded-xl border-l-4 border-[#ff751f]">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Memberikan nilai tambah melalui produk dan jasa berkualitas premium
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="relative">
              <div className="flex items-center justify-center mb-8">
                <div className="px-8 py-3 bg-[#ff751f] text-white text-xl font-bold rounded-full">
                  MISI
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4 p-6 bg-gradient-to-l from-[#ff751f]/10 to-transparent rounded-xl border-r-4 border-[#ff751f]">
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Mengembangkan konten hiburan yang inspiratif dan menghibur untuk semua kalangan
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <Film className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gradient-to-l from-[#ff751f]/10 to-transparent rounded-xl border-r-4 border-[#ff751f]">
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Menyediakan produk retail berkualitas tinggi yang memenuhi kebutuhan lifestyle modern
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gradient-to-l from-[#ff751f]/10 to-transparent rounded-xl border-r-4 border-[#ff751f]">
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Memproduksi komponen konstruksi dengan standar internasional untuk pembangunan infrastruktur
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <HardHat className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gradient-to-l from-[#ff751f]/10 to-transparent rounded-xl border-r-4 border-[#ff751f]">
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      Menjalin kemitraan strategis yang saling menguntungkan dengan seluruh stakeholder
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 bg-[#ff751f] rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Central Circle */}
          <div className="flex justify-center mt-12">
            <div className="w-48 h-48 rounded-full border-8 border-[#ff751f] flex items-center justify-center bg-white shadow-2xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#ff751f] mb-1">VISI DAN MISI</div>
                <div className="text-sm text-gray-600">PT BINASOL</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
