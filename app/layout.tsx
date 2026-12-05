import type { ReactNode } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './globals.css';

type LayoutProps = {
    children: ReactNode;
};

export default function RootLayout({children} : LayoutProps) {
  return (
    <html lang="es">
      <body>
        <Header />
          <main>
            {children}
          </main>
        <Footer />
      </body>
    </html>
  );
}
