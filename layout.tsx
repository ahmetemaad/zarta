
import React from 'react';
export const metadata = { title: 'Zarta', description: 'Campaign-ready AI fashion photos' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
