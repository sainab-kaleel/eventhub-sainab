import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { FavouritesProvider } from '@/context/FavouritesContext';

export const metadata: Metadata = {
  title: 'EventHub',
  description: 'Discover and book local events across Sri Lanka.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface">
        <FavouritesProvider>
          <Header />
          <main>{children}</main>
          <footer className="border-t border-border px-6 py-4 text-xs text-ink-600">
            © 2026 EventHub · A DotTech Software training project
          </footer>
        </FavouritesProvider>
      </body>
    </html>
  );
}