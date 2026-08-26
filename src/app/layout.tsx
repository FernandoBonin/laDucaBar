import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import './globals.css';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'La Duca Bar — Cardápio Digital',
  description: 'Cardápio digital de consulta do La Duca Bar no Tatuapé. Boa comida, bons drinks e música.',
  openGraph: {
    title: 'La Duca Bar — Cardápio Digital',
    description: 'Cardápio digital de consulta do La Duca Bar no Tatuapé. Boa comida, bons drinks e música.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolageGrotesque.variable} ${inter.variable} dark`}>
      <body className="bg-[#141313] text-[#e5e2e1] min-h-screen flex flex-col antialiased selection:bg-[#0a0a0a] selection:text-[#c9c6c5]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}


