import type {Metadata} from 'next';
import './globals.css';
import PortfolioLink from '@/components/portfolio-link';
import GithubLink from '@/components/github-link';

export const metadata: Metadata = {
  title: 'Palette Prime',
  description: 'Palette Prime is a modern color palette generator',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet"></link>
      </head>
      <body className="font-body antialiased">
        {children}
        <PortfolioLink />
        <GithubLink />
        </body>
    </html>
  );
}
