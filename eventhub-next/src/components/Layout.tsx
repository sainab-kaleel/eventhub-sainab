import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-border px-6 py-4 text-xs text-ink-600">
        © 2026 EventHub · A DotTech Software training project
      </footer>
    </div>
  );
}