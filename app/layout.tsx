export const metadata = {
  title: 'Next.js + Ollama Demo',
  description: 'A simple chat demo using Next.js and local Ollama',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>{children}</body>
    </html>
  );
}
