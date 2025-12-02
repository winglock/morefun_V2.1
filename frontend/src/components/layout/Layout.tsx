import React from 'react';
import Link from 'next/link';
import WalletConnect from '../shared/WalletConnect';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      {/* --- Background Layers (완전히 뒤로) --- */}
      <div className="fixed inset-0 z-0">
        <div className="cyberpunk-bg" />
        <div className="ambient-light animate-pulse" />
        <div className="noise-overlay" />
        <div className="scanlines" />
      </div>

      {/* --- Foreground Content (앞으로) --- */}
      <div className="relative z-10">
        {/* --- Navbar --- */}
        <nav className="w-full h-20 border-b border-white/5 flex items-center justify-between px-6 md:px-12 fixed top-0 left-0 right-0 z-50 glass-panel">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer">
              {/* 로고 (SVG) */}
              <div className="relative w-10 h-10 animate-bounce">
                  <div className="absolute inset-0 bg-neon-purple blur opacity-70 group-hover:opacity-100 transition duration-500"></div>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 w-full h-full text-neon-light">
                      <path d="M4 6H20V19H4V6Z" stroke="currentColor" strokeWidth="2" fill="#1a0b2e"/>
                      <path d="M4 6H20V9H4V6Z" fill="currentColor" fillOpacity="0.8"/>
                      <path d="M10 13H14V15H10V13Z" fill="#EC4899"/>
                  </svg>
              </div>
              <span className="text-2xl font-black tracking-tighter text-white neon-text group-hover:text-neon-pink transition duration-300">
                MOREFUN
              </span>
            </div>
          </Link>

          {/* 지갑 버튼 */}
          <div className="relative group">
              <div className="absolute inset-0 bg-neon-purple/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition"></div>
              <WalletConnect />
          </div>
        </nav>

        {/* --- Main Content --- */}
        <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
          {children}
        </main>

        {/* --- Footer --- */}
        <footer className="border-t border-white/5 py-12 text-center text-gray-500 text-sm bg-black/80 backdrop-blur-md">
          <p className="mb-2 tracking-widest font-bold">MOREFUN PROJECT © 2024</p>
          <p className="font-mono text-xs opacity-50 text-neon-cyan">BUILT ON MEMECORE TESTNET</p>
        </footer>
      </div>
    </div>
  );
}