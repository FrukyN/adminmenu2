import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from './components/sidebar';

export const metadata: Metadata = {
  title: 'FiveM Admin Panel',
  description: 'Správa FiveM serveru',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body>
        <div className="d-flex">
          <Sidebar />

          {/* Hlavní obsahová část */}
          <main className="flex-grow-1 bg-dark min-vh-100 p-4">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}