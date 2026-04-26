import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Serif } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const notoSerif = Noto_Serif({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sim-ya Korean Restaurant",
  description:
    "Experience premium Korean dining, BBQ, drinks, and warm hospitality at Sim-ya Korean Restaurant in Albany, Auckland. Reserve your table today.",
  keywords: [
    "Korean restaurant Auckland",
    "Korean BBQ Auckland",
    "Sim-ya restaurant",
    "Albany Korean restaurant",
    "Korean food Auckland",
  ],
  openGraph: {
    title: "Sim-ya Korean Restaurant",
    description:
      "Experience premium Korean dining, BBQ, drinks, and warm hospitality at Sim-ya Korean Restaurant in Albany, Auckland.",
    type: "website",
    locale: "en_NZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${beVietnam.variable} ${notoSerif.variable} dark`}
    >
      <head>
        {/* Material Symbols for icons */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
