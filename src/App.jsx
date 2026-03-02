/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Gamepad2, X, Maximize2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './games.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeGame = () => {
    setSelectedGame(null);
    setIsFullScreen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedGame(null)}>
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Gamepad2 className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              NEXUS GAMES
            </span>
          </div>

          <div className="relative flex-1 max-w-md ml-8 hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
            />
          </div>

          <nav className="flex items-center gap-6 ml-8">
            <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Popular</button>
            <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">New</button>
            <button className="px-4 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-emerald-400 transition-colors">
              Sign In
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {selectedGame ? (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold">{selectedGame.title}</h2>
                  <p className="text-zinc-400 mt-1">{selectedGame.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsFullScreen(!isFullScreen)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
                    title="Toggle Fullscreen"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={closeGame}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
                    title="Close Game"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className={`relative bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl ${isFullScreen ? 'fixed inset-0 z-50 rounded-none' : 'aspect-video w-full'}`}>
                {isFullScreen && (
                  <button
                    onClick={() => setIsFullScreen(false)}
                    className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-black/80 rounded-full backdrop-blur-md"
                  >
                    <X className="w-6 h-6" />
                  </button>
                )}
                <iframe
                  src={selectedGame.url}
                  className="w-full h-full border-none"
                  allow="autoplay; fullscreen; pointer-lock"
                  title={selectedGame.title}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <h3 className="text-lg font-bold mb-4">About this game</h3>
                    <p className="text-zinc-400 leading-relaxed">
                      {selectedGame.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                      Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
                      quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Players</span>
                        <span className="text-emerald-400">12.4k active</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Rating</span>
                        <span className="text-zinc-200">4.8/5.0</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500">Category</span>
                        <span className="text-zinc-200">Arcade</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                    <ExternalLink className="w-4 h-4" />
                    Open in New Tab
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="relative h-96 rounded-3xl overflow-hidden group">
                <img
                  src="https://picsum.photos/seed/gaming/1920/1080"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  alt="Featured"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 sm:p-12 space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-black text-xs font-bold rounded-full uppercase tracking-wider">
                    Featured Game
                  </div>
                  <h1 className="text-4xl sm:text-6xl font-black tracking-tighter">
                    THE FUTURE OF <br />
                    <span className="text-emerald-400">UNBLOCKED GAMING</span>
                  </h1>
                  <p className="text-zinc-300 text-lg sm:text-xl max-w-lg">
                    Access hundreds of premium web games instantly. No downloads, no blocks, just pure fun.
                  </p>
                  <button 
                    onClick={() => handleGameSelect(gamesData[0])}
                    className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-emerald-400 transition-all transform hover:-translate-y-1"
                  >
                    Play Now
                  </button>
                </div>
              </section>

              {/* Search Mobile */}
              <div className="sm:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search games..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                  />
                </div>
              </div>

              {/* Games Grid */}
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <span className="w-2 h-8 bg-emerald-500 rounded-full" />
                    All Games
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-zinc-500">
                    <span>Showing {filteredGames.length} results</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredGames.map((game, index) => (
                    <motion.div
                      key={game.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleGameSelect(game)}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 mb-3 transition-all group-hover:border-emerald-500/50 group-hover:shadow-2xl group-hover:shadow-emerald-500/10">
                        <img
                          src={game.thumbnail}
                          alt={game.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                            <Gamepad2 className="w-6 h-6 text-black" />
                          </div>
                        </div>
                      </div>
                      <h3 className="font-bold text-lg group-hover:text-emerald-400 transition-colors">{game.title}</h3>
                      <p className="text-zinc-500 text-sm line-clamp-1">{game.description}</p>
                    </motion.div>
                  ))}
                </div>

                {filteredGames.length === 0 && (
                  <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                      <Search className="w-8 h-8 text-zinc-600" />
                    </div>
                    <p className="text-zinc-500">No games found matching "{searchQuery}"</p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="text-emerald-400 hover:underline"
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4 text-black" />
                </div>
                <span className="font-bold tracking-tight">NEXUS GAMES</span>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">
                The ultimate destination for unblocked web games. Play your favorites anywhere, anytime.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-zinc-400">Categories</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="hover:text-white cursor-pointer transition-colors">Action</li>
                <li className="hover:text-white cursor-pointer transition-colors">Puzzle</li>
                <li className="hover:text-white cursor-pointer transition-colors">Arcade</li>
                <li className="hover:text-white cursor-pointer transition-colors">Strategy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-zinc-400">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-zinc-400">Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 flex-1"
                />
                <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-400 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
            <p>© 2026 Nexus Games. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-zinc-400 cursor-pointer">Twitter</span>
              <span className="hover:text-zinc-400 cursor-pointer">Discord</span>
              <span className="hover:text-zinc-400 cursor-pointer">GitHub</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
