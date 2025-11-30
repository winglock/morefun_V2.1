import React, { useEffect, useState } from 'react';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { Wallet, ChevronDown } from 'lucide-react';

export default function WalletConnect() {
  // Reown Hooks 사용
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  
  // Hydration Error 방지용 (Next.js 필수)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // 연결 핸들러
  const handleClick = () => {
    if (open) {
      open(); // Reown 모달 열기
    }
  };

  // 마운트 전에는 로딩 상태 반환
  if (!mounted) {
    return (
      <button className="px-6 py-2 rounded-full border border-white/10 bg-white/5 animate-pulse text-transparent">
        Loading...
      </button>
    );
  }

  // [상태 1] 연결되지 않음 -> 네온 'CONNECT' 버튼
  if (!isConnected) {
    return (
      <button 
        onClick={handleClick}
        className="group relative px-6 py-2.5 rounded-full font-bold font-mono text-sm tracking-wide transition-all duration-300 hover:scale-105"
      >
        {/* 네온 배경 효과 */}
        <div className="absolute inset-0 bg-neon-purple/20 blur-md rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 border border-neon-purple/50 rounded-full group-hover:border-neon-purple group-hover:shadow-[0_0_15px_#A855F7] transition-all"></div>
        
        {/* 버튼 텍스트 */}
        <div className="relative flex items-center gap-2 text-white group-hover:text-neon-light">
          <Wallet size={16} />
          <span>CONNECT WALLET</span>
        </div>
      </button>
    );
  }

  // [상태 2] 연결됨 -> 유리 질감 + 주소 표시
  return (
    <button 
      onClick={handleClick}
      className="group relative flex items-center gap-0 pl-4 pr-1 py-1 rounded-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-neon-purple/50 transition-all duration-300"
    >
      {/* 주소 및 아바타 컨테이너 */}
      <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 group-hover:bg-white/10 transition-colors">
        {/* 상태 표시등 */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        
        <span className="font-mono text-sm font-bold text-white">
          {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '0x...'}
        </span>
        
        {/* Reown 스타일 아바타 (Gradient Mock) */}
        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-neon-purple to-neon-cyan shadow-inner"></div>
        
        <ChevronDown size={14} className="text-gray-500 group-hover:text-white transition-colors" />
      </div>
    </button>
  );
}