import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'PharmaRelief | Smart Near-Expiry Tablet Donation Network',
  description:
    'Donate and receive valid near-expiry tablets and medicines. Reducing pharmaceutical waste, connecting verified donors with NGOs and charitable clinics.',
  keywords: [
    'medicine donation',
    'near expiry tablets',
    'donate medicines',
    'free clinic tablets',
    'NGO medicine redistribution',
    'prevent medicine waste',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
