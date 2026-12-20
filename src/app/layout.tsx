import type { Metadata } from 'next';
import { JetBrains_Mono, Manrope, Sora } from 'next/font/google';
import { getSettings } from '@/lib/queries';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: settings.meta_title || `${settings.site_name} — ${settings.role}`,
    description: settings.meta_description || settings.hero_description,
    keywords: [
      'Mohammed Shohel',
      'Full-Stack Developer',
      'DevOps Automation',
      'CI/CD',
      'GitHub Actions',
      'Full-Stack Deployment',
      'SSH',
      'rsync',
      'cPanel API',
      'Secrets Management',
      'Chattogram',
    ],
    openGraph: {
      title: settings.meta_title || settings.site_name,
      description: settings.meta_description || settings.hero_description,
      type: 'website',
      siteName: settings.site_name,
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.meta_title || settings.site_name,
      description: settings.meta_description || settings.hero_description,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
