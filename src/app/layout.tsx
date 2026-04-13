import type { Metadata } from "next";
import StoreProvider from "@/store/StoreProvider";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Abdulla Al Muhit | Frontend Developer",
    template: "%s | Abdulla Al Muhit",
  },
  description:
    "Frontend Developer specializing in Next.js, TypeScript, React, and Redux Toolkit. Building production-level web applications with modern technologies.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Redux Toolkit",
    "Portfolio",
    "Abdulla Al Muhit",
  ],
  authors: [{ name: "Abdulla Al Muhit" }],
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "Abdulla Al Muhit | Frontend Developer",
    description:
      "Frontend Developer specializing in Next.js, TypeScript, React, and Redux Toolkit.",
    type: "website",
    locale: "en_US",
  },
};

/**
 * Root layout — wraps every page.
 * Provides the Redux store and applies global styles/fonts.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-poppins bg-gray-900 text-white">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
