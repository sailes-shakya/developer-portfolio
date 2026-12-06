import "@fontsource-variable/inter-tight";
import "@fontsource/caveat/600.css";
import "@fontsource/caveat/700.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/playful/Navbar";
import Footer from "@/components/playful/Footer";
import { buildRootMetadata, buildStructuredData } from "@/lib/seo";
import "./globals.css";

export const metadata = buildRootMetadata();

export const viewport = {
  themeColor: "#F3F3F1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const structuredData = buildStructuredData();

  return (
    <html lang="en" data-theme="light">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="canvas-dots font-sans">
        <SmoothScrollProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
