import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Beyond UI Journal',
  description: 'A modern engineering and design blog platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-slate-50`}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-x-2">
                  <span className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm tracking-tighter">
                    BUI
                  </span>
                  <span className="text-sm font-bold tracking-tight text-slate-950">
                    Beyond UI <span className="text-indigo-600 font-medium">Journal</span>
                  </span>
                </div>
              </div>
            </header>

            {/* Core Content Layer */}
            <div className="flex-1 bg-slate-50/50">
              {children}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}