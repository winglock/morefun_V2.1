import React, { useEffect, useState } from 'react';
import { useWallet } from '../../context/WalletContext'; 
import { Wallet } from 'lucide-react';

export default function WalletConnect() {
  const { connectWallet, account, balance, isConnected } = useWallet();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (!isConnected) {
    return (
      <button 
        onClick={connectWallet}
        className="group relative px-6 py-2.5 rounded-full font-bold font-mono text-sm tracking-wide transition-all duration-300 hover:scale-105"
      >
        <div className="absolute inset-0 bg-neon-purple/20 blur-md rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 border border-neon-purple/50 rounded-full group-hover:border-neon-purple group-hover:shadow-[0_0_15px_#A855F7] transition-all"></div>
        <div className="relative flex items-center gap-2 text-white group-hover:text-neon-light">
          <Wallet size={16} />
          <span>CONNECT METAMASK</span>
        </div>
      </button>
    );
  }

  return (
    <button className="group relative flex items-center gap-0 pl-4 pr-1 py-1 rounded-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-purple/50 transition-all duration-300 cursor-default">
      <div className="hidden md:flex flex-col items-end mr-3 text-right">
        <span className="text-xs font-mono text-gray-400">BALANCE</span>
        <span className="text-sm font-bold text-neon-green">{balance} ETH</span>
      </div>
      <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 group-hover:bg-white/10 transition-colors">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="font-mono text-sm font-bold text-white">
          {account?.slice(0, 6)}...{account?.slice(-4)}
        </span>
        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-neon-purple to-neon-cyan shadow-inner"></div>
      </div>
    </button>
  );
}