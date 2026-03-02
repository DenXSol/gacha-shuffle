'use client';

import React, { useState, useRef } from 'react';
import { Trash2, RotateCw } from 'lucide-react';

// Card background images - these will be loaded from /public folder
const CARD_BACKGROUNDS = [
  '/image_10058.png',
  '/image_10059.png',
  '/image_10060.png',
  '/image_10061.png',
  '/image_10062.png',
  '/image_10063.png',
];

export default function GachaShuffle() {
  const [participants, setParticipants] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [winners, setWinners] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentWinner, setCurrentWinner] = useState(null);
  const [activeTab, setActiveTab] = useState('shuffle');
  const carouselRef = useRef(null);

  // Update carousel offset when participants change
  React.useEffect(() => {
    // Initial setup
  }, [participants]);

  const handleTextareaChange = (e) => {
    const text = e.target.value;
    setInputValue(text);
    
    const names = text
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0);
    
    setParticipants(names);
  };

  const removeParticipant = (index) => {
    const newParticipants = participants.filter((_, i) => i !== index);
    setParticipants(newParticipants);
    setInputValue(newParticipants.join('\n'));
  };

  const getBackgroundImage = (index) => {
    const bgIndex = index % CARD_BACKGROUNDS.length;
    return CARD_BACKGROUNDS[bgIndex];
  };

  const spin = async () => {
    if (participants.length === 0 || isSpinning) return;

    setIsSpinning(true);
    setCurrentWinner(null);

    const winnerIndex = Math.floor(Math.random() * participants.length);
    const winner = participants[winnerIndex];

    const carousel = carouselRef.current;
    if (carousel) {
      // Start from centered position
      const cardWidth = 216;
      const initialPosition = -(winnerIndex * cardWidth);
      
      carousel.style.transition = 'none';
      carousel.style.transform = `translateX(${initialPosition}px)`;
      
      await new Promise(resolve => setTimeout(resolve, 50));
      
      // Calculate final position to land on winner
      const targetPosition = -(participants.length * cardWidth) - (winnerIndex * cardWidth);
      
      // Smooth deceleration
      carousel.style.transition = 'transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.98)';
      carousel.style.transform = `translateX(${targetPosition}px)`;

      setTimeout(() => {
        setCurrentWinner(winner);
        setWinners([
          {
            name: winner,
            timestamp: new Date().toLocaleTimeString(),
            date: new Date().toLocaleDateString()
          },
          ...winners
        ]);
        setIsSpinning(false);
      }, 3600);
    }
  };

  const resetSpin = () => {
    if (carouselRef.current) {
      carouselRef.current.style.transition = 'none';
      carouselRef.current.style.transform = 'translateX(0)';
    }
    setCurrentWinner(null);
  };

  const clearWinners = () => {
    setWinners([]);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Impact, sans-serif' }}>
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(168, 239, 23, 0.1) 25%, rgba(168, 239, 23, 0.1) 26%, transparent 27%, transparent 74%, rgba(168, 239, 23, 0.1) 75%, rgba(168, 239, 23, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(168, 239, 23, 0.1) 25%, rgba(168, 239, 23, 0.1) 26%, transparent 27%, transparent 74%, rgba(168, 239, 23, 0.1) 75%, rgba(168, 239, 23, 0.1) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header with Logo */}
        <header className="border-b border-amber-300/20 bg-gradient-to-b from-black via-black to-transparent sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-center">
            <img 
              src="/logo_bueno_pro_21.png" 
              alt="GACHA" 
              className="h-20 object-contain drop-shadow-2xl"
            />
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 w-full px-6 py-8">
          <div className="space-y-8 max-w-6xl mx-auto">
            
            {/* Carousel at Top */}
            <div className="space-y-6">
              {/* Carousel Container */}
              <div className="relative h-96 backdrop-blur-sm bg-gradient-to-b from-white/5 to-white/0 border border-amber-300/20 rounded-2xl overflow-visible shadow-2xl">
                <div className="absolute inset-0 flex items-center">
                  <div className="relative w-full h-full flex items-center">
                    {/* Triangle Pointer */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                      <div style={{
                        width: 0,
                        height: 0,
                        borderLeft: '20px solid transparent',
                        borderRight: '20px solid transparent',
                        borderTop: '30px solid rgba(168, 239, 23, 0.8)',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                      }}></div>
                    </div>
                    {/* Carousel */}
                    <div
                      ref={carouselRef}
                      className="flex gap-6 h-full px-8 items-center"
                      style={{ 
                        width: 'max-content',
                        transform: `translateX(0px)`,
                        transition: 'none'
                      }}
                    >
                      {participants.length === 0 ? (
                        <div className="w-full flex items-center justify-center text-gray-500 text-lg">
                          Add participants to begin
                        </div>
                      ) : (
                        <>
                          {[...participants, ...participants, ...participants].map((name, idx) => {
                            const actualIndex = idx % participants.length;
                            const bgImage = getBackgroundImage(actualIndex);
                            
                            return (
                              <div
                                key={idx}
                                className="flex-shrink-0 rounded-2xl border-2 border-amber-300/40 flex flex-col justify-between backdrop-blur-sm group hover:border-amber-300/60 transition overflow-hidden relative"
                                style={{
                                  width: '200px',
                                  height: '320px',
                                  backgroundImage: `linear-gradient(135deg, rgba(168, 186, 48, 0.4), rgba(0, 0, 0, 0.6)), url('${bgImage}')`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                  backgroundAttachment: 'fixed'
                                }}
                              >
                                {/* Overlay */}
                                <div className="absolute inset-0 opacity-40 group-hover:opacity-30 transition"></div>

                                {/* Content Overlay */}
                                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                                  <p className="text-3xl font-black text-amber-300 break-words text-center px-2" style={{ fontFamily: 'Impact, sans-serif', letterSpacing: '0.05em', textShadow: '4px 4px 0 rgba(0,0,0,1), -2px -2px 0 rgba(0,0,0,1), -2px 2px 0 rgba(0,0,0,1), 2px -2px 0 rgba(0,0,0,1), 0px 4px 0 rgba(0,0,0,1), 4px 0px 0 rgba(0,0,0,1)' }}>{name}</p>
                                </div>
                              </div>
                            );
                          })}
                        </>
                      )}
                    </div>

                    {/* Center Indicator */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                      <div className="w-1 h-96 bg-gradient-to-b from-amber-300/60 via-amber-300/40 to-amber-300/0 blur-sm"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex gap-4">
                <button
                  onClick={spin}
                  disabled={participants.length === 0 || isSpinning}
                  className="flex-1 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-black font-black py-4 rounded-xl transition transform hover:scale-105 text-lg uppercase tracking-widest shadow-lg"
                  style={{ fontFamily: 'Impact, sans-serif', letterSpacing: '0.1em' }}
                >
                  {isSpinning ? 'SPINNING...' : 'SPIN'}
                </button>
                <button
                  onClick={resetSpin}
                  disabled={isSpinning}
                  className="px-6 bg-white/10 hover:bg-white/20 disabled:bg-white/5 border border-amber-300/30 hover:border-amber-300/60 text-amber-300 font-bold rounded-xl transition"
                >
                  <RotateCw size={20} />
                </button>
              </div>

              {/* Winner Popup */}
              {currentWinner && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn" onClick={() => setCurrentWinner(null)}>
                  <div className="max-w-md w-full shadow-2xl animate-scaleIn" onClick={(e) => e.stopPropagation()}>
                    {/* Show the winning card */}
                    <div className="rounded-3xl border-2 border-amber-300 overflow-hidden relative"
                      style={{
                        width: '100%',
                        aspectRatio: '200/320',
                        backgroundImage: `linear-gradient(135deg, rgba(168, 186, 48, 0.4), rgba(0, 0, 0, 0.6)), url('${getBackgroundImage(participants.indexOf(currentWinner))}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      {/* Name overlay centered on card */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
                        <p className="text-7xl font-black text-amber-300 text-center break-words max-w-xs" style={{ fontFamily: 'Impact, sans-serif', letterSpacing: '0.05em', textShadow: '4px 4px 0 rgba(0,0,0,1), -2px -2px 0 rgba(0,0,0,1), -2px 2px 0 rgba(0,0,0,1), 2px -2px 0 rgba(0,0,0,1), 0px 4px 0 rgba(0,0,0,1), 4px 0px 0 rgba(0,0,0,1)' }}>{currentWinner}</p>
                        <p className="text-amber-300/70 text-xs uppercase tracking-widest" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>🎉 WINNER 🎉</p>
                      </div>
                    </div>

                    {/* Close button below card */}
                    <div className="bg-gradient-to-b from-white/10 to-white/5 border-2 border-t-0 border-amber-300 rounded-b-3xl p-6 text-center">
                      <button
                        onClick={() => setCurrentWinner(null)}
                        className="w-full bg-amber-300 hover:bg-amber-200 text-black font-black py-3 rounded-xl transition"
                        style={{ fontFamily: 'Impact, sans-serif' }}
                      >
                        CLOSE
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-amber-300/20"></div>

            {/* Bottom Section - Tabs and Content */}
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex gap-2 border-b border-amber-300/20">
                <button
                  onClick={() => setActiveTab('shuffle')}
                  className={`px-6 py-3 font-bold uppercase text-xs tracking-widest transition border-b-2 ${
                    activeTab === 'shuffle'
                      ? 'text-amber-300 border-amber-300'
                      : 'text-gray-500 border-transparent hover:text-gray-400'
                  }`}
                  style={{ fontFamily: 'Impact, sans-serif' }}
                >
                  Participants ({participants.length})
                </button>
                <button
                  onClick={() => setActiveTab('results')}
                  className={`px-6 py-3 font-bold uppercase text-xs tracking-widest transition border-b-2 ${
                    activeTab === 'results'
                      ? 'text-amber-300 border-amber-300'
                      : 'text-gray-500 border-transparent hover:text-gray-400'
                  }`}
                  style={{ fontFamily: 'Impact, sans-serif' }}
                >
                  Results ({winners.length})
                </button>
              </div>

              {/* Participants Tab */}
              {activeTab === 'shuffle' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Input Section */}
                  <div className="backdrop-blur-sm bg-white/5 border border-amber-300/30 rounded-xl p-6 shadow-2xl h-fit">
                    <h2 className="text-sm font-black uppercase tracking-widest text-amber-300 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>Add Participants</h2>
                    <div className="space-y-3">
                      <p className="text-xs text-amber-300/60">Enter names (one per line)</p>
                      <textarea
                        value={inputValue}
                        onChange={handleTextareaChange}
                        placeholder="John&#10;Jane&#10;Bob&#10;Alice&#10;&#10;Or paste a list..."
                        className="w-full h-64 bg-black/50 border border-amber-300/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-300/60 focus:ring-1 focus:ring-amber-300/30 transition resize-none font-mono text-sm"
                      />
                      <p className="text-xs text-amber-300/50">Changes save automatically</p>
                    </div>
                  </div>

                  {/* Participants List */}
                  <div className="backdrop-blur-sm bg-white/5 border border-amber-300/30 rounded-xl p-6 shadow-2xl">
                    <h3 className="text-sm font-black uppercase tracking-widest text-amber-300 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                      Entries ({participants.length})
                    </h3>
                    <div className="space-y-2 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-amber-300/30 scrollbar-track-black/50">
                      {participants.length === 0 ? (
                        <p className="text-gray-500 text-sm italic py-8 text-center">Add names to get started</p>
                      ) : (
                        participants.map((name, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between bg-black/50 border border-amber-300/20 rounded-lg px-4 py-3 group hover:border-amber-300/50 transition"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <span className="text-amber-300/60 text-xs font-bold w-6 text-right" style={{ fontFamily: 'Impact, sans-serif' }}>{idx + 1}</span>
                              <span className="text-sm text-amber-100 flex-1 truncate" style={{ fontFamily: 'Impact, sans-serif' }}>{name}</span>
                            </div>
                            <button
                              onClick={() => removeParticipant(idx)}
                              className="opacity-0 group-hover:opacity-100 transition text-red-400 hover:text-red-300 p-1"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Results Tab */}
              {activeTab === 'results' && (
                <div className="space-y-4">
                  {winners.length === 0 ? (
                    <div className="backdrop-blur-sm bg-white/5 border border-amber-300/30 rounded-2xl p-12 text-center text-gray-500">
                      <p>No winners yet. Start spinning!</p>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={clearWinners}
                        className="w-full px-4 py-2 text-sm bg-red-950/30 hover:bg-red-950/50 border border-red-600/30 text-red-400 rounded-lg transition"
                        style={{ fontFamily: 'Impact, sans-serif' }}
                      >
                        Clear All Results
                      </button>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-amber-300/30 scrollbar-track-black/50 pr-2">
                        {winners.map((winner, idx) => (
                          <div
                            key={idx}
                            className="backdrop-blur-sm bg-gradient-to-br from-white/5 to-white/0 border border-amber-300/30 hover:border-amber-300/60 rounded-xl p-4 transition"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <p className="font-black text-amber-300 text-lg line-clamp-2" style={{ fontFamily: 'Impact, sans-serif' }}>{winner.name}</p>
                                <p className="text-amber-300/50 text-xs mt-1">{winner.date}</p>
                                <p className="text-amber-300/40 text-xs">{winner.timestamp}</p>
                              </div>
                              <div className="text-2xl">🏆</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thumb-amber-300\/30::-webkit-scrollbar-thumb {
          background-color: rgba(168, 239, 23, 0.3);
          border-radius: 3px;
        }

        .scrollbar-track-black\/50::-webkit-scrollbar-track {
          background-color: rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </div>
  );
}