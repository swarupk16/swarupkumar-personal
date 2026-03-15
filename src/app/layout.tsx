import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Swarup Kumar | Head of Software Engineering & Digital Transformation Leader',
  description:
    'Swarup Kumar – 20+ years of engineering leadership across automotive, fintech, healthtech and digital dentistry. PMP | SAFe SPC | Data Science | 4 Patents.',
  keywords: [
    'Swarup Kumar',
    'Software Engineering Leader',
    'Digital Transformation',
    'SAFe Agile',
    'Data Analytics',
    'Product Management',
    'Straumann Group',
    'Bangalore',
  ],
  openGraph: {
    title: 'Swarup Kumar | Engineering & Digital Transformation Leader',
    description: 'Multidisciplinary leader with 20+ years scaling engineering teams and data-driven products.',
    url: 'https://www.swarupkumar.com',
    siteName: 'Swarup Kumar',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swarup Kumar | Engineering Leader',
    description: '20+ years in software engineering leadership, data science, and digital transformation.',
    creator: '@iamswarupkumar',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Swarup Kumar',
              jobTitle: 'Head of Software Engineering',
              url: 'https://www.swarupkumar.com',
              sameAs: [
                'https://www.linkedin.com/in/swarupkumar/',
                'https://x.com/iamswarupkumar',
              ],
              address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
