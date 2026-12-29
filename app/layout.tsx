import "./globals.css";
import type { Metadata } from "next";
import { theme } from "@/lib/theme";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsApp";
import PigeonCursor from "@/components/PigeonCursour";
import VideoPreloader from "@/components/VideoPreLoader";

export const metadata: Metadata = {
  title: {
    default: `${theme.brand.name} - ${theme.brand.tagline}`,
    template: `%s | ${theme.brand.name}`,
  },
  description:
    "Pigeon Engineering Projects, Trading & General Services - Qatar-based construction, manpower, facilities, security and technical services.",
  metadataBase: new URL("https://www.pigeonengg.com"),
  keywords: [
    "Pigeon Engineering",
    "Qatar construction",
    "technical manpower Qatar",
    "facilities management Doha",
    "engineering services Qatar",
  ],
  openGraph: {
    title: `${theme.brand.name} - ${theme.brand.tagline}`,
    description:
      "Building Qatar’s next chapter through people, precision and practical expertise.",
    type: "website",
    locale: "en_US",
    url: "https://www.pigeonengg.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll />
        {/* <VideoPreloader videoSrc="/videos/Loader.mp4" /> */}

        {children}
        <WhatsAppButton />
        <PigeonCursor />
      </body>
    </html>
  );
}
