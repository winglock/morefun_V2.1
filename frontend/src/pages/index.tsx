import React from 'react';
import Link from "next/link";

export default function Home() {
  const games = [
    { 
      id: "deathfun",
      name: "DEATH FUN", 
      path: "/deathfun", 
      desc: "지뢰를 피해 꼭대기까지. 극한의 심리전.", 
      active: true,
      colorClass: "purple",
      bgImage: "https://images.unsplash.com/photo-1635326444826-06c8f8d98344?q=80&w=600"
    },
    { 
      id: "sumo",
      name: "SUMO", 
      path: "/sumo", 
      desc: "오더북의 압력을 견뎌라. 황소와 곰의 힘겨루기.", 
      active: true,
      colorClass: "green",
      bgImage: "https://images.unsplash.com/photo-1614726365723-49fa977e2034?q=80&w=600"
    },
    { 
      id: "rektrace",
      name: "REKT RACE", 
      path: "/rektrace", 
      desc: "가장 빨리 잃는 사람이 승리한다. 역발상 레이스.", 
      active: true,
      colorClass: "red",
      bgImage: "https://images.unsplash.com/photo-1642104704074-907c0698b98d?q=80&w=600"
    },
    { 
      id: "bomb",
      name: "BOMB", 
      path: "/bomb", 
      desc: "터지기 전에 넘겨라. 폭탄 돌리기 서바이벌.", 
      active: true,
      colorClass: "pink",
      bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600"
    },
    { 
      id: "coliseum",
      name: "COLISEUM", 
      path: "/coliseum", 
      desc: "1000배 레버리지 1vs1 단판 승부.", 
      active: true,
      colorClass: "cyan",
      bgImage: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=600"
    },
  ];

  // 색상별 클래스 매핑
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, {
      text: string;
      border: string;
      bg: string;
      hoverBg: string;
      shadow: string;
    }> = {
      purple: {
        text: "text-neon-purple",
        border: "border-neon-purple/50 hover:border-neon-purple",
        bg: "bg-neon-purple/20",
        hoverBg: "hover:bg-neon-purple",
        shadow: "hover:shadow-neon-purple/20"
      },
      green: {
        text: "text-neon-green",
        border: "border-neon-green/50 hover:border-neon-green",
        bg: "bg-neon-green/20",
        hoverBg: "hover:bg-neon-green",
        shadow: "hover:shadow-neon-green/20"
      },
      red: {
        text: "text-neon-red",
        border: "border-neon-red/50 hover:border-neon-red",
        bg: "bg-neon-red/20",
        hoverBg: "hover:bg-neon-red",
        shadow: "hover:shadow-neon-red/20"
      },
      pink: {
        text: "text-neon-pink",
        border: "border-neon-pink/50 hover:border-neon-pink",
        bg: "bg-neon-pink/20",
        hoverBg: "hover:bg-neon-pink",
        shadow: "hover:shadow-neon-pink/20"
      },
      cyan: {
        text: "text-neon-cyan",
        border: "border-neon-cyan/50 hover:border-neon-cyan",
        bg: "bg-neon-cyan/20",
        hoverBg: "hover:bg-neon-cyan",
        shadow: "hover:shadow-neon-cyan/20"
      }
    };
    return colorMap[color] || colorMap.purple;
  };

  return (
    <div className="relative z-20">
      {/* Hero Section - 애니메이션 클래스 제거 */}
      <section className="text-center mb-24 relative">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-neon-purple to-neon-pink rounded-full blur-[150px] opacity-20 pointer-events-none animate-pulse"></div>
          
          <h1 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter leading-none drop-shadow-2xl">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">TRADING IS</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-pink to-neon-purple neon-text animate-glow">DOPAMINE</span>
          </h1>
          
          <p className="text-gray-300 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light drop-shadow-md">
              <span className="text-neon-cyan font-bold">Web 2.5</span> Hybrid Arcade.<br/>
              Trust your <span className="text-neon-pink font-bold">instincts</span>.
          </p>
      </section>

      {/* Game Cards Grid */}
      <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="text-3xl font-black flex items-center gap-3">
              <span className="w-3 h-3 bg-neon-green rounded-full animate-ping"></span>
              LIVE GAMES
          </h2>
          <span className="text-neon-pink font-mono text-sm animate-pulse">● ONLINE</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game) => {
          const colors = getColorClasses(game.colorClass);
          
          return (
            <Link key={game.id} href={game.active ? game.path : "#"}>
              <div className={`group relative h-96 rounded-3xl glass-panel p-1 overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300 border ${colors.border} shadow-lg ${colors.shadow}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                  {/* 배경 이미지 */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-60"
                    style={{ backgroundImage: `url('${game.bgImage}')` }}
                  ></div>
                  
                  {/* 상태 뱃지 */}
                  <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-white">
                      {game.active ? "🔥 HOT" : "🔒 LOCKED"}
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                      <div className={`${colors.text} font-mono text-xs mb-2 font-bold tracking-[0.2em] uppercase`}>
                        {game.active ? "LIVE NOW" : "COMING SOON"}
                      </div>
                      <h3 className="text-4xl font-black text-white mb-3 italic uppercase drop-shadow-lg">{game.name}</h3>
                      <p className="text-gray-300 text-sm mb-6 opacity-80 group-hover:opacity-100 transition">{game.desc}</p>
                      
                      <div className={`w-full h-12 ${colors.bg} border ${colors.border} rounded-xl flex items-center justify-center ${colors.text} font-bold ${colors.hoverBg} hover:text-black transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                          {game.active ? "PLAY NOW" : "WAITLIST"}
                      </div>
                  </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}