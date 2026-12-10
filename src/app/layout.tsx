import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from '../components/sidebar';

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
        <div className="d-flex min-vh-100">
          <Sidebar />
          <main className="flex-grow-1 min-w-0 p-4">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}