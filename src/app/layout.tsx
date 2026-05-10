import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FlowRoute — AI City Adventures',
  description: 'Tell us your time budget, and AI creates the best possible city memory.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'FlowRoute — AI City Adventures',
    description: 'AI-optimized city routes based on your time, interests, and travel style.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090b]">{children}</body>
    </html>
  );
}
