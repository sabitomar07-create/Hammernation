import './globals.css';
import Shell from '@/components/Shell';

export const metadata = { title: 'HAMMER Forge 01', description: 'HAMMER sneakers. Forged in black, silver and electric orange.' };
export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
