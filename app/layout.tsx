import "./globals.css";

export const metadata = {
  title: "Simplilearn Executive Roundtable",
  description: "The Skills That Matter Next",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
