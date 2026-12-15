import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Özgeçmiş Oluşturucu',
  description: 'Next.js + Supabase tabanlı CV oluşturma uygulaması',
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='tr'>
      <body>
        {children}
        <Script
          src='https://stats.berkansozer.com/script.js'
          data-website-id='eca584e0-2c32-4b7e-884a-8f0f14c5abd4'
          strategy='afterInteractive'
        />
      </body>
    </html>
  );
}
