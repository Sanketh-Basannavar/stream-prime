import React from 'react';
import { X, Play, Maximize2, Volume2, SkipForward } from 'lucide-react';
import { Movie } from '../types';

interface VideoModalProps {
  movie: Movie | null;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-in fade-in duration-300">
      <div className="relative w-full h-full md:w-[90%] md:h-[90%] bg-black md:rounded-lg overflow-hidden flex flex-col">
        {/* Video Overlay simulation */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
          <div className="pointer-events-auto">
             <h2 className="text-2xl font-bold text-white drop-shadow-md">{movie.title}</h2>
             <p className="text-gray-300 text-sm drop-shadow-md">S1 E1 - Pilot</p>
          </div>
          <button 
            onClick={onClose}
            className="pointer-events-auto p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors border border-white/20"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Fake Video Content */}
        <div className="flex-1 relative bg-[#111] flex items-center justify-center group">
          <img 
            src={movie.heroUrl} 
            alt="Playing" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-white text-center">
                <p className="text-lg font-medium animate-pulse mb-4">Buffering Stream...</p>
                <div className="w-16 h-16 border-4 border-t-[#00a8e1] border-white/20 rounded-full animate-spin mx-auto"></div>
             </div>
          </div>
          
          {/* Controls Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             {/* Progress Bar */}
             <div className="w-full h-1.5 bg-gray-600 rounded-full mb-4 cursor-pointer group/bar">
                <div className="w-[35%] h-full bg-[#00a8e1] rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full scale-0 group-hover/bar:scale-100 transition-transform"></div>
                </div>
             </div>

             <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-6">
                    <Play className="w-8 h-8 fill-white cursor-pointer hover:scale-110 transition-transform" />
                    <button className="hover:text-[#00a8e1]"><SkipForward className="w-6 h-6" /> <span className="text-xs">10s</span></button>
                    <Volume2 className="w-6 h-6 cursor-pointer" />
                    <span className="text-sm font-medium">14:20 / {movie.duration}</span>
                </div>
                <div className="flex items-center gap-4">
                     <span className="text-xs font-bold border border-white/50 px-1 rounded">HD</span>
                     <Maximize2 className="w-5 h-5 cursor-pointer hover:scale-110" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;