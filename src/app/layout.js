import "./globals.css";

export const metadata = {
  title: "StepLoop",
  description: "Marketplace sepatu bekas modern",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-black text-white min-h-screen">{children}</body>
    </html>
  );
}
