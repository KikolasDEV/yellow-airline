import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const AppShell = ({ children }: { children: ReactNode }) => {
  return (
    <div className="app-shell flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="app-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
};
