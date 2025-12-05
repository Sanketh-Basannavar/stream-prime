import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import AIAssistant from './components/AIAssistant';
import VideoModal from './components/VideoModal';
import { MOCK_MOVIES, CATEGORIES, MOCK_CHANNELS, GENRES } from './constants';
import { Movie, View } from './types';
import { Play, ShoppingBag } from 'lucide-react';

const App: React.FC = () => {
  const [heroMovie, setHeroMovie] = useState<Movie>(MOCK_MOVIES[0]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchResults, setSearchResults] = useState<Movie[] | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  // Rotate hero movie occasionally or on refresh
  useEffect(() => {
    const candidates = [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[3], MOCK_MOVIES[8], MOCK_MOVIES[9]];
    const randomIdx = Math.floor(Math.random() * candidates.length);
    setHeroMovie(candidates[randomIdx]);
  }, []);

  const handleSearch = (query: string) => {
    if (!query) {
      setSearchResults(null);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const results = MOCK_MOVIES.filter(m => 
      m.title.toLowerCase().includes(lowerQuery) || 
      m.genre.some(g => g.toLowerCase().includes(lowerQuery))
    );
    setSearchResults(results);
  };

  const handlePlay = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleWatchlist = (movie: Movie) => {
    setWatchlist(prev => {
        const exists = prev.find(m => m.id === movie.id);
        if (exists) {
            return prev.filter(m => m.id !== movie.id);
        }
        return [...prev, movie];
    });
  };

  const navigate = (view: View) => {
    setCurrentView(view);
    setSearchResults(null);
    window.scrollTo(0, 0);
  };

  // --- View Components ---

  const HomeView = () => (
    <>
      <Hero 
        movie={heroMovie} 
        onPlay={handlePlay} 
        isInWatchlist={watchlist.some(m => m.id === heroMovie.id)}
        onToggleWatchlist={() => toggleWatchlist(heroMovie)}
      />
      
      <div className="-mt-24 relative z-20 space-y-4">
        {CATEGORIES.map((category) => (
          <MovieRow 
            key={category.id} 
            title={category.title} 
            movies={category.items} 
            onMovieClick={handlePlay}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
        ))}
        <MovieRow 
          title="Recommended for You" 
          movies={[...MOCK_MOVIES].reverse().slice(0, 6)} 
          onMovieClick={handlePlay} 
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />
      </div>
    </>
  );

  const StoreView = () => (
    <div className="pt-8 px-4 md:px-12 pb-20">
       <div className="flex items-center gap-3 mb-8">
            <ShoppingBag className="w-8 h-8 text-[#e4b102]" />
            <h1 className="text-3xl font-bold">Store</h1>
       </div>
       
       <div className="bg-gradient-to-r from-[#19232c] to-[#0f171e] p-8 rounded-lg mb-12 border border-gray-700">
          <h2 className="text-2xl font-bold mb-2 text-[#e4b102]">Rent or Buy</h2>
          <p className="text-gray-300">Early Access to new movies, before they stream anywhere else.</p>
       </div>

       <div className="space-y-8">
          <MovieRow 
            title="New Movies to Rent" 
            movies={MOCK_MOVIES.slice(8, 12)} 
            onMovieClick={handlePlay} 
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
          <MovieRow 
            title="Deals of the Week" 
            movies={MOCK_MOVIES.slice(0, 5)} 
            onMovieClick={handlePlay} 
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
       </div>
    </div>
  );

  const LiveView = () => (
      <div className="pt-8 px-4 md:px-12 pb-20 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            Live TV
        </h1>
        <div className="bg-[#19232c] rounded-lg border border-gray-700 overflow-hidden">
            {MOCK_CHANNELS.map((channel) => (
                 <div key={channel.id} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0 hover:bg-[#2a3440] cursor-pointer transition-colors group">
                    <div className={`w-16 h-16 ${channel.color} rounded flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                    {channel.logo}
                    </div>
                    <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-white truncate">{channel.name}</h3>
                    <p className="text-gray-400 text-sm truncate"><span className="text-[#00a8e1] font-bold">LIVE</span> {channel.program}</p>
                    <div className="w-full bg-gray-700 h-1 mt-3 rounded-full overflow-hidden">
                        <div className="bg-[#00a8e1] h-full w-[45%]"></div>
                    </div>
                    </div>
                    <div className="text-gray-400 text-sm hidden md:block whitespace-nowrap">{channel.time}</div>
                    <button className="p-3 bg-white/10 rounded-full hover:bg-[#00a8e1] transition-colors">
                         <Play className="w-5 h-5 fill-white text-white" />
                    </button>
                </div>
            ))}
        </div>
      </div>
  );

  const CategoriesView = () => (
      <div className="pt-8 px-4 md:px-12 pb-20">
        <h1 className="text-3xl font-bold mb-8">Categories</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {GENRES.map((genre, idx) => (
                <div key={idx} className="aspect-video bg-[#19232c] hover:scale-105 transition-transform cursor-pointer rounded-lg flex items-center justify-center border border-gray-700 hover:border-[#00a8e1] relative overflow-hidden group shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2a3440] to-[#0f171e] group-hover:from-[#00a8e1]/20 group-hover:to-black transition-colors"></div>
                    <span className="font-bold text-xl relative z-10 drop-shadow-lg">{genre}</span>
                </div>
            ))}
        </div>
      </div>
  );

  const MyStuffView = () => (
      <div className="pt-8 px-4 md:px-12 pb-20 min-h-[70vh]">
          <h1 className="text-3xl font-bold mb-8">My Stuff</h1>
          <div className="flex gap-6 border-b border-gray-700 mb-8">
               <button className="pb-2 border-b-2 border-white font-bold">Watchlist</button>
               <button className="pb-2 text-gray-400 hover:text-white transition-colors">Purchases</button>
          </div>

          {watchlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 bg-[#19232c] rounded-full flex items-center justify-center mb-4">
                      <Play className="w-8 h-8 text-gray-500 ml-1" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Your Watchlist is empty</h3>
                  <p className="text-gray-400 max-w-md">Add movies and shows to your Watchlist to keep track of what you want to watch.</p>
                  <button onClick={() => navigate('home')} className="mt-6 bg-[#2a3440] hover:bg-[#384454] px-6 py-2 rounded font-semibold transition-colors">
                      Browse Movies
                  </button>
              </div>
          ) : (
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {watchlist.map(movie => (
                    <div 
                      key={movie.id} 
                      className="aspect-video relative group cursor-pointer transition-transform hover:scale-105"
                      onClick={() => handlePlay(movie)}
                    >
                      <img src={movie.thumbnailUrl} alt={movie.title} className="w-full h-full object-cover rounded-md shadow-lg" />
                      
                      <button 
                        className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full hover:bg-[#00a8e1] transition-colors opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(movie);
                        }}
                      >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      </button>

                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md pointer-events-none">
                        <Play className="w-10 h-10 fill-white text-white" />
                      </div>
                    </div>
                  ))}
             </div>
          )}
      </div>
  );

  return (
    <div className="min-h-screen bg-[#0f171e] text-white font-sans selection:bg-[#00a8e1] selection:text-white pb-20">
      <Navbar 
        onSearch={handleSearch} 
        onMenuToggle={toggleMenu} 
        currentView={currentView}
        onNavigate={navigate}
      />
      
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-[#0f171e]/95 backdrop-blur-sm md:hidden p-6 space-y-6 animate-in slide-in-from-left duration-200 border-t border-gray-800">
            <nav className="flex flex-col gap-6">
              <button className="text-lg font-medium text-left text-white hover:text-[#00a8e1]" onClick={() => { navigate('home'); toggleMenu(); }}>Home</button>
              <button className="text-lg font-medium text-left text-gray-300 hover:text-[#00a8e1]" onClick={() => { navigate('store'); toggleMenu(); }}>Store</button>
              <button className="text-lg font-medium text-left text-gray-300 hover:text-[#00a8e1]" onClick={() => { navigate('live'); toggleMenu(); }}>Live TV</button>
              <button className="text-lg font-medium text-left text-gray-300 hover:text-[#00a8e1]" onClick={() => { navigate('categories'); toggleMenu(); }}>Categories</button>
              <button className="text-lg font-medium text-left text-gray-300 hover:text-[#00a8e1]" onClick={() => { navigate('mystuff'); toggleMenu(); }}>My Stuff</button>
              <div className="h-px bg-gray-800 my-2"></div>
              <button className="text-lg font-medium text-left text-gray-300 hover:text-[#00a8e1]" onClick={toggleMenu}>Settings</button>
            </nav>
        </div>
      )}

      {searchResults ? (
        <div className="px-4 md:px-12 pt-8 min-h-[50vh]">
          <h2 className="text-2xl font-bold mb-6">Search Results</h2>
          {searchResults.length === 0 ? (
            <p className="text-gray-400">No titles found matching your search.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {searchResults.map(movie => (
                <div 
                  key={movie.id} 
                  className="aspect-video relative group cursor-pointer"
                  onClick={() => handlePlay(movie)}
                >
                  <img src={movie.thumbnailUrl} alt={movie.title} className="w-full h-full object-cover rounded-md" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                     <p className="font-bold text-center px-2">{movie.title}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
            {currentView === 'home' && <HomeView />}
            {currentView === 'store' && <StoreView />}
            {currentView === 'live' && <LiveView />}
            {currentView === 'categories' && <CategoriesView />}
            {currentView === 'mystuff' && <MyStuffView />}
        </>
      )}

      {/* Footer */}
      <footer className="mt-20 py-10 text-center text-gray-400 text-sm border-t border-gray-800 bg-[#0f171e]">
        <div className="mb-4 flex justify-center gap-6">
           <a href="#" className="hover:underline">Terms and Privacy Notice</a>
           <a href="#" className="hover:underline">Send us feedback</a>
           <a href="#" className="hover:underline">Help</a>
        </div>
        <p>© 1996-2024, Stream Prime, Inc. or its affiliates</p>
      </footer>

      <AIAssistant movies={MOCK_MOVIES} />
      
      <VideoModal 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
      />
    </div>
  );
};

export default App;