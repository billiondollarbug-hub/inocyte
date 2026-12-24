import './globals.css';

export const metadata = {
  title: 'INOCYTE — Building Enduring Companies',
  description: 'INOCYTE identifies promising ideas, builds sustainable businesses, and provides ongoing strategic support.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
