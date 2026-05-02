import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Liberia Sands Resort | Luxury Beach Haven',
  description: 'Book your escape to the most pristine beachfront luxury resort in Liberia. Experience local hospitality and unmatched ocean views.',
  openGraph: {
    "title": "Liberia Sands Resort | Luxury Beach Haven",
    "description": "Experience unparalleled tranquility in Liberia.",
    "siteName": "Liberia Sands Resort",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Liberia Sands Resort | Luxury Beach Haven",
    "description": "Your tropical escape awaits."
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
