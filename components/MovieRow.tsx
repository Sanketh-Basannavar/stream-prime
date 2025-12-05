import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, Check } from 'lucide-react';
import { Movie } from '../types';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  watchlist?: Movie[];
  onToggleWatchlist?: (movie: Movie) => void;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, onMovieClick, watchlist = [], onToggleWatchlist }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const isInWatchlist = (movieId: string) => {
    return watchlist.some(m => m.id === movieId);
  };

  return (
    <div className="py-6 px-4 md:px-12 relative group/row">
      <div className="flex items-end gap-3 mb-3">
        <h2 className="text-xl md:text-2xl font-bold text-white"><span className="text-[#00a8e1]">Prime</span> {title}</h2>
        <a href="#" className="text-xs text-[#00a8e1] font-semibold mb-1 hover:underline">See more</a>
      </div>
      
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-20 bg-black/50 hover:bg-black/70 w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 rounded-r-md"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        <div 
          ref={rowRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-8 pt-4 pl-1"
        >
          {movies.map((movie) => {
            const inWatchlist = isInWatchlist(movie.id);
            return (
              <div 
                key={movie.id} 
                className="flex-none w-[160px] md:w-[240px] aspect-video relative group/card cursor-pointer transition-all duration-300 ease-in-out hover:scale-110 hover:z-30 origin-center"
              >
                <div onClick={() => onMovieClick(movie)} className="w-full h-full">
                  <img 
                    src={movie.thumbnailUrl} 
                    alt={movie.title} 
                    className="w-full h-full object-cover rounded-md shadow-lg"
                  />
                  
                  {/* Prime Tag on Image */}
                  {movie.isPrime && (
                    <div className="absolute top-2 left-2 z-10 opacity-100 group-hover/card:opacity-0 transition-opacity">
                        <span className="text-[10px] font-bold text-[#00a8e1]">prime</span>
                    </div>
                  )}
                </div>

                {/* Hover Card Content */}
                <div className="absolute inset-0 bg-[#19232c] rounded-md shadow-2xl opacity-0 group-hover/card:opacity-100 transition-all duration-300 scale-95 group-hover/card:scale-100 flex flex-col justify-between overflow-hidden ring-2 ring-[#0f171e] pointer-events-none group-hover/card:pointer-events-auto">
                  <div className="relative h-1/2" onClick={() => onMovieClick(movie)}>
                     <img src={movie.thumbnailUrl} className="w-full h-full object-cover" />
                     <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border-2 border-white hover:bg-[#00a8e1] hover:border-[#00a8e1] transition-colors">
                              <Play className="w-5 h-5 fill-white text-white pl-0.5" />
                          </div>
                     </div>
                  </div>
                  
                  <div className="p-3">
                    <h3 className="font-bold text-sm text-white truncate">{movie.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-1">
                       {movie.isPrime && <span className="text-[#00a8e1] font-bold">prime</span>}
                       <span>{movie.year}</span>
                       <span className="border border-gray-600 px-1 rounded">{movie.rating}</span>
                    </div>
                    <p className="text-[10px] text-gray-300 mt-2 line-clamp-2 leading-tight">
                      {movie.description}
                    </p>
                    
                    <div className="flex items-center gap-2 mt-3">
                      {onToggleWatchlist && (
                          <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleWatchlist(movie);
                            }}
                            className={`p-1 rounded-full ${inWatchlist ? 'bg-[#00a8e1] hover:bg-[#0092c4]' : 'bg-[#2a3440] hover:bg-white/20'} transition-colors`}
                            title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                          >
                              {inWatchlist ? <Check className="w-3 h-3 text-white" /> : <Plus className="w-3 h-3 text-white" />}
                          </button>
                      )}
                      <button className="p-1 rounded-full bg-[#2a3440] hover:bg-white/20 transition-colors">
                          <ThumbsUp className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-20 bg-black/50 hover:bg-black/70 w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 rounded-l-md"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;