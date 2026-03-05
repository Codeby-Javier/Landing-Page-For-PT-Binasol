import { useState } from "react";
import { Play, Star, Calendar, ExternalLink, Ticket, Youtube, Tv, ChevronLeft, ChevronRight } from "lucide-react";
import { useParams, Link } from "react-router";

// Product data for all categories
const products = {
  film: [
    {
      id: 1,
      title: "The Last Chronicles",
      description: "A thrilling journey through time and mystery that will keep you on the edge of your seat",
      genre: ["Drama", "Thriller", "Mystery"],
      rating: 8.4,
      year: 2026,
      poster: "/src/asset/Perfilman.jpg",
      banner: "/src/asset/Perfilman.jpg",
      cast: [
        { name: "John Anderson", role: "Lead Actor", image: "https://images.unsplash.com/photo-1714750977930-e7a7f4611257?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RvciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MTg4NzU3Mnww&ixlib=rb-4.1.0&q=80&w=1080" },
        { name: "Sarah Mitchell", role: "Lead Actress", image: "https://images.unsplash.com/photo-1706824261799-55343861e08e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4ODc1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
        { name: "Michael Roberts", role: "Director", image: "https://images.unsplash.com/photo-1641135698530-8d919344c0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXJlY3RvciUyMG1hbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzE4ODc1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
        { name: "Emily Chen", role: "Supporting", image: "https://images.unsplash.com/photo-1706824261799-55343861e08e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4ODc1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080" }
      ],
      episodes: [
        { number: 1, title: "The Beginning", platforms: [{ name: "Netflix", url: "https://netflix.com", icon: <Tv size={14}/> }, { name: "YouTube", url: "https://youtube.com", icon: <Youtube size={14}/> }], thumbnail: "/src/asset/Perfilman.jpg" },
        { number: 2, title: "Rising Tensions", platforms: [{ name: "Cinema XXI", url: "https://21cineplex.com", icon: <Ticket size={14}/> }, { name: "CGV", url: "https://cgv.id", icon: <Ticket size={14}/> }], thumbnail: "/src/asset/Perfilman.jpg" },
        { number: 3, title: "The Revelation", platforms: [{ name: "Netflix", url: "https://netflix.com", icon: <Tv size={14}/> }], thumbnail: "/src/asset/Perfilman.jpg" }
      ]
    },
    {
      id: 2,
      title: "Mystery Unveiled",
      description: "An investigative thriller that keeps you guessing until the very end",
      genre: ["Mystery", "Thriller"],
      rating: 8.1,
      year: 2026,
      poster: "/src/asset/Perfilman.jpg",
      banner: "/src/asset/Perfilman.jpg",
      cast: [
        { name: "David Wilson", role: "Lead Actor", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RvciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MTg4NzU3Mnww&ixlib=rb-4.1.0&q=80&w=1080" },
        { name: "Lisa Brown", role: "Lead Actress", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3RyZXNzJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4ODc1NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080" }
      ],
      episodes: [
        { number: 1, title: "The Discovery", platforms: [{ name: "Netflix", url: "https://netflix.com", icon: <Tv size={14}/> }], thumbnail: "/src/asset/Perfilman.jpg" }
      ]
    }
  ]
};

export function Film() {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id) : 1;
  
  // Find product across all categories
  let product = null;
  let categoryKey = "";
  for (const [key, productsList] of Object.entries(products)) {
    const found = productsList.find(p => p.id === productId);
    if (found) {
      product = found;
      categoryKey = key;
      break;
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">Product not found</h2>
          <Link to="/film" className="text-[#ff751f] mt-4 inline-block">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const [currentImage, setCurrentImage] = useState(0);
  const productImages = [product.poster, product.poster, product.poster, product.poster];

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Hero Banner */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
        <img
          src={productImages[currentImage]}
          alt="Hero Banner"
          className="w-full h-full object-cover"
        />
        <button className="absolute top-1/2 left-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-20">
          <ChevronLeft className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev - 1 + productImages.length) % productImages.length)} />
        </button>
        <button className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-20">
          <ChevronRight className="w-5 h-5" onClick={() => setCurrentImage((prev) => (prev + 1) % productImages.length)} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded">
                NOW PLAYING
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded">
                Featured
              </span>
            </div>
            <button className="flex items-center gap-3 px-8 py-3 bg-white hover:bg-gray-100 text-black rounded-lg font-medium transition-colors">
              <Play className="w-5 h-5 fill-current" />
              Play Trailer
            </button>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column - Poster */}
            <div className="lg:col-span-3">
              <div className="sticky top-24">
                <img
                  src={product.poster}
                  alt="Movie Poster"
                  className="w-full rounded-lg shadow-2xl mb-4"
                />
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-[#ff751f] text-white text-xs font-bold rounded">13+</span>
                    <span className="text-gray-400 text-sm">Age Rating</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.genre.map((g, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">{g}</span>
                    ))}
                  </div>
                  <div className="text-gray-400 text-sm flex items-center gap-2">
                    <ExternalLink size={16} className="text-[#ff751f]" />
                    <span>Tersedia di Platform Resmi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="lg:col-span-9">
              <div className="mb-8">
                <h1 className="text-5xl font-bold text-white mb-4">
                  {product.title}
                </h1>
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#ff751f] fill-current" />
                    <span className="text-xl text-white font-medium">{product.rating}</span>
                    <span className="text-gray-400">/10</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{product.year}</span>
                  </div>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Cast & Crew */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6">Cast & Crew</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  {product.cast.map((person, index) => (
                    <div key={index} className="text-center group cursor-pointer">
                      <div className="relative mb-3">
                        <img
                          src={person.image}
                          alt={person.name}
                          className="w-full aspect-square object-cover rounded-full border-4 border-gray-800 group-hover:border-[#ff751f] transition-colors"
                        />
                      </div>
                      <h3 className="text-white font-medium mb-1">{person.name}</h3>
                      <p className="text-sm text-gray-400">{person.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info Nonton List */}
              <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Info Tempat Menonton</h2>
                <div className="space-y-4">
                  {product.episodes.map((episode) => (
                    <div
                      key={episode.number}
                      className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg bg-gray-800/50 border border-transparent hover:border-gray-700 transition-all"
                    >
                      <div className="relative w-full sm:w-40 h-24 flex-shrink-0 rounded overflow-hidden">
                        <img
                          src={episode.thumbnail}
                          alt={episode.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[#ff751f] text-xs font-bold uppercase tracking-wider">Episode {episode.number}</span>
                          <h3 className="text-lg font-medium text-white mb-3">
                            {episode.title}
                          </h3>
                        </div>
                        
                        {/* Links Section */}
                        <div className="flex flex-wrap gap-3">
                          {episode.platforms.map((platform, idx) => (
                            <a
                              key={idx}
                              href={platform.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-1.5 bg-gray-700 hover:bg-[#ff751f] text-white text-xs font-semibold rounded-md transition-colors"
                            >
                              {platform.icon}
                              Tonton di {platform.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
