import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MediaResourceHints } from "@/components/MediaResourceHints";
import "../index.css";

const title = "Rohit Yadav | Portfolio";
const description = "Professional Video Editor & Visual Artist Portfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://rohit-portfolio-phi.vercel.app"),
  title: "Rohit Yadav | Visual Artist",
  description: "Portfolio of Rohit Yadav - Professional Video Editor, Motion Designer, VFX Compositor, and 3D Artist.",
  authors: [{ name: "Rohit Yadav" }],
  icons: { icon: { url: "/icon.jpg", type: "image/jpeg" } },
  openGraph: { title, description, type: "website", images: ["/icon.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/icon.jpg"] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MediaResourceHints />
        {children}
      </body>
    </html>
  );
}
