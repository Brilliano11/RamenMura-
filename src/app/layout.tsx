import type { Metadata } from "next";
import "@mantine/core/styles.css";
import "./globals.css";

import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "RamenMura | Reservasi & Pre-Order Ramen",
  description:
    "Website reservasi meja, pre-order ramen, QR check-in, dan dashboard operasional untuk RamenMura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
