/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {}, 
  reactStrictMode: true,
  // Reown 및 Wagmi 관련 패키지를 트랜스파일(변환)하도록 설정
  transpilePackages: [
    '@reown/appkit',
    '@reown/appkit-adapter-wagmi',
    '@wagmi/core',
    '@wagmi/connectors',
    'wagmi',
    'viem'
  ],
  webpack: (config) => {
    // Web3 라이브러리들이 자주 일으키는 모듈 호환성 문제 해결
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  }
};

export default nextConfig;