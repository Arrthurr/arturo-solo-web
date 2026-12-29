import type { Metadata, Viewport } from 'next';
import ScrollToTop from '@/components/ScrollToTop';
import { THEME_INIT_SCRIPT } from '@/lib/theme-script';
import './globals.css';
import './studio.css';

const title = 'Arturo Solo | Custom business software';
const description = 'I’m Arthur. I build custom software for small businesses and nonprofits so your team can answer everyday questions as part of doing the work.';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f5' },
    { media: '(prefers-color-scheme: dark)', color: '#121417' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s | Arturo Solo LLC',
  },
  description,
  authors: [{ name: 'Arthur Turnbull', url: 'https://arturosolo.com' }],
  creator: 'Arturo Solo LLC',
  publisher: 'Arturo Solo LLC',
  metadataBase: new URL('https://arturosolo.com'),
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://arturosolo.com',
    siteName: 'Arturo Solo LLC',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-display">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
