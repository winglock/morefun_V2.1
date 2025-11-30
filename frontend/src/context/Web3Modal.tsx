'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import { WagmiProvider, type Config } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { mainnet, arbitrum } from '@reown/appkit/networks'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'

// 1. Project ID
const projectId = '86ce8af44d866823ef6a7716da896b53'

// 2. MemeCore Testnet 정의
const memeCoreTestnet = {
  id: 13371337,
  name: 'MemeCore Testnet',
  nativeCurrency: { name: 'Meme Token', symbol: 'M', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.memecore.io'] },
  },
  blockExplorers: {
    default: { name: 'MemeScan', url: 'https://scan.memecore.io' },
  },
} as const;

// 3. Networks
const networks = [memeCoreTestnet, mainnet, arbitrum]

// 4. Wagmi Adapter (서버에서 안전하게 생성)
const wagmiAdapter = new WagmiAdapter({
  projectId,
  networks
})

// 5. Query Client
const queryClient = new QueryClient()

export function Web3ModalProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // 클라이언트에서만 AppKit 초기화
    const initAppKit = async () => {
      const { createAppKit } = await import('@reown/appkit/react')
      
      createAppKit({
        adapters: [wagmiAdapter],
        networks: [memeCoreTestnet],
        projectId,
        metadata: {
          name: 'MoreFun',
          description: 'Web3 Dopamine Arcade',
          url: 'https://morefun.game',
          icons: ['https://avatars.githubusercontent.com/u/37784886']
        },
        themeMode: 'dark',
        themeVariables: {
          '--w3m-font-family': 'Inter, sans-serif',
          '--w3m-accent': '#A855F7',
          '--w3m-color-mix': '#000000',
          '--w3m-color-mix-strength': 40,
          '--w3m-border-radius-master': '12px'
        }
      })
    }

    initAppKit()
  }, [])

  // SSR 중에는 아무것도 렌더링하지 않음
  if (!mounted) {
    return null
  }

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export { wagmiAdapter }