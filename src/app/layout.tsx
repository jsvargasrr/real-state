import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Global metadata applied across the application.
 * Next.js uses this object to generate base HTML head tags.
 */
export const metadata: Metadata = {
  title: "Million Luxury - Real Estate",
  description: "Premium real estate solutions for discerning buyers and sellers",
};

/**
 * RootLayout
 *
 * Wraps the entire application with:
 * - Global HTML structure
 * - Navigation bar (sticky)
 * - Footer section
 * - Global styles (globals.css)
 *
 * This is the top-level layout used by all routes.
 * Every page inside the `app` directory is rendered inside `children`.
 */
export default function RootLayout({
  children,
}: Readonly<{
  /** Nested routes and page-level content rendered inside the main layout. */
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        {/* Global navigation bar */}
        <Navbar />

        {/* Main application content */}
        <main style={{ flex: 1 }}>
          {children}
        </main>

        {/* Global footer */}
        <Footer />
      </body>
    </html>
  );
}
