import React from 'react';
import { Play, Plus, Info, Check } from 'lucide-react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  isInWatchlist: boolean;
  onToggleWatchlist: () => void;
}

const Hero: React.FC<HeroProps> = ({ movie, onPlay, isInWatchlist, onToggleWatchlist }) => {
  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden group">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear group-hover:scale-105"
        style={{ backgroundImage: `url(${movie.heroUrl})` }}
      >
         <div className="absolute inset-0 bg-gradient-to-r from-[#0f171e] via-[#0f171e]/40 to-transparent"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-[#0f171e] via-[#0f171e]/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-4 md:px-12 max-w-4xl pt-20">
        <div className="uppercase text-[#00a8e1] font-bold tracking-widest text-sm mb-2">
            Prime Original
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
          {movie.title}
        </h1>
        
        <div className="flex items-center gap-3 text-gray-300 text-sm md:text-base mb-6 font-medium">
            {movie.isPrime && <span className="text-[#00a8e1] font-bold">prime</span>}
            <span>•</span>
            <span>{movie.year}</span>
            <span>•</span>
            <span className="bg-gray-700 px-1.5 py-0.5 rounded text-xs">{movie.rating}</span>
            <span>•</span>
            <span>{movie.duration}</span>
        </div>

        <p className="text-gray-200 text-base md:text-lg mb-8 line-clamp-3 md:line-clamp-none max-w-2xl text-shadow">
          {movie.description}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={() => onPlay(movie)}
            className="bg-[#00a8e1] hover:bg-[#0092c4] text-white px-6 md:px-8 py-3 rounded-md font-semibold flex items-center gap-2 transition-colors"
          >
            <Play className="w-5 h-5 fill-white" />
            Play
          </button>
          <button 
            onClick={onToggleWatchlist}
            className={`${isInWatchlist ? 'bg-[#00a8e1]/20 border border-[#00a8e1] text-[#00a8e1]' : 'bg-[#2a3440] hover:bg-[#384454] text-white'} px-6 md:px-8 py-3 rounded-md font-semibold flex items-center gap-2 transition-all`}
          >
            {isInWatchlist ? (
                <>
                    <Check className="w-5 h-5" />
                    In Watchlist
                </>
            ) : (
                <>
                    <Plus className="w-5 h-5" />
                    Watchlist
                </>
            )}
          </button>
          <button className="bg-[#2a3440] hover:bg-[#384454] text-white p-3 rounded-full transition-colors md:hidden">
            <Info className="w-5 h-5" />
          </button>
          <button className="hidden md:flex bg-transparent hover:bg-[#2a3440]/50 border-2 border-transparent hover:border-gray-500 text-gray-300 px-6 py-3 rounded-md font-semibold items-center gap-2 transition-all">
            <Info className="w-5 h-5" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;