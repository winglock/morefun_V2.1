import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Layout from '../components/layout/Layout';
// 1. 방금 만든 배터리(Provider)를 가져옵니다.
import { Web3ModalProvider } from '../context/Web3Modal'; 

export default function App({ Component, pageProps }: AppProps) {
  return (
    // 2. 배터리로 앱 전체를 감싸줍니다 (여는 태그)
    <Web3ModalProvider> 
      
      {/* 3. 그 안에 디자인 틀(Layout)이 들어갑니다 */}
      <Layout>
        {/* 4. 그 안에 실제 페이지 내용이 들어갑니다 */}
        <Component {...pageProps} />
      </Layout>

    </Web3ModalProvider> // 5. 닫는 태그
  );
}