import { useState } from "react";
import { Link } from "react-router";
import { Play, Star, Clock, ChevronLeft, ChevronRight } from "lucide-react";

const featuredMovie = {
  id: 1,
  title: "The Last Chronicles",
  description: "A thrilling journey through time and mystery that will keep you on the edge of your seat",
  genre: ["Drama", "Thriller", "Mystery"],
  rating: 8.4,
  year: 2026,
  poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  banner: "https://images.unsplash.com/photo-1694903631966-f0e5d06cd703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMGZpbG0lMjBjaW5lbWElMjBkYXJrfGVufDF8fHx8MTc3MTg4NzU3MHww&ixlib=rb-4.1.0&q=80&w=1080"
};

const movieCategories = [
  {
    title: "PT Binasol Originals",
    movies: [
      { id: 1, title: "The Last Chronicles", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.4 },
      { id: 2, title: "Mystery Unveiled", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.1 },
      { id: 3, title: "Dark Horizon", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.9 },
      { id: 4, title: "Silent Echo", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.3 },
      { id: 5, title: "Beyond Tomorrow", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.0 }
    ]
  },
  {
    title: "Trending Now",
    movies: [
      { id: 6, title: "Action Hero", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.8 },
      { id: 7, title: "Love Story", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.2 },
      { id: 8, title: "The Journey", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.7 },
      { id: 9, title: "City Lights", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.5 },
      { id: 10, title: "Final Stand", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.6 }
    ]
  },
  {
    title: "Action Movies",
    movies: [
      { id: 11, title: "Explosive Force", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.5 },
      { id: 12, title: "Speed Chase", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.9 },
      { id: 13, title: "Combat Zone", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.0 },
      { id: 14, title: "Maximum Impact", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.4 },
      { id: 15, title: "Strike Team", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.8 }
    ]
  },
  {
    title: "Drama Series",
    movies: [
      { id: 16, title: "Family Ties", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.6 },
      { id: 17, title: "Lost Dreams", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.3 },
      { id: 18, title: "Second Chance", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.1 },
      { id: 19, title: "The Promise", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 8.4 },
      { id: 20, title: "Broken Hearts", poster: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHBvc3RlciUyMHZlcnRpY2FsfGVufDF8fHx8MTc3MTc5OTMwOXww&ixlib=rb-4.1.0&q=80&w=1080", rating: 7.9 }
    ]
  }
];

function MovieRow({ title, movies }: { title: string; movies: any[] }) {
  return (
    <div className="mb-12">
      <h3 className="text-2xl font-bold text-white mb-6">{title}</h3>
      <div className="relative group">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/film/watch/${movie.id}`}
              className="flex-shrink-0 w-48 group/card"
            >
              <div className="relative rounded-lg overflow-hidden transition-all hover:scale-105 hover:ring-4 hover:ring-[#ff751f]">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full aspect-[2/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-2 text-white text-sm mb-1">
                      <Star className="w-4 h-4 text-[#ff751f] fill-current" />
                      <span>{movie.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <h4 className="text-white mt-2 font-medium truncate">{movie.title}</h4>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FilmCatalog() {
  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Hero Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
        <img
          src={featuredMovie.banner}
          alt={featuredMovie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-end">
          <div className="container mx-auto px-6 pb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded">
                  FEATURED
                </span>
                <div className="flex items-center gap-2 text-white">
                  <Star className="w-5 h-5 text-[#ff751f] fill-current" />
                  <span className="text-xl font-medium">{featuredMovie.rating}</span>
                </div>
              </div>
              <h1 className="text-6xl font-bold text-white mb-4">
                {featuredMovie.title}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-white/80">{featuredMovie.year}</span>
                <div className="flex gap-2">
                  {featuredMovie.genre.map((g, i) => (
                    <span key={i} className="px-2 py-1 bg-gray-800 text-gray-300 text-sm rounded">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xl text-white/90 mb-8">
                {featuredMovie.description}
              </p>
              <Link
                to={`/film/watch/${featuredMovie.id}`}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#ff751f] hover:bg-[#e66a1c] text-white rounded-lg font-medium transition-colors shadow-xl"
              >
                <Play className="w-6 h-6 fill-current" />
                Play Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Movie Categories */}
      <section className="py-12 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          {movieCategories.map((category, index) => (
            <MovieRow key={index} title={category.title} movies={category.movies} />
          ))}
        </div>
      </section>
    </div>
  );
}
