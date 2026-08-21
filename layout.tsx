import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Agathe Chevrier — Graphiste',
  description: 'Design, communication et projets créatifs sur-mesure.',
  metadataBase: new URL('https://chevrieragathe.wordpress.com'),
  openGraph: { title: 'Agathe Chevrier — Graphiste', description: 'Design, communication et projets créatifs sur-mesure.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
