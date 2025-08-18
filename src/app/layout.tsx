import Layout from '@/components/Layout';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GoWork',
  description: 'Building the future of freelancing',
  // icons: {
  //   icon: '/logo.png',
  // }
  icons: {
    icon: {
      url: "./logo.png",
      type: "image/png",
    },
    shortcut: { url: "./logo.png", type: "image/png" },
  },

  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
