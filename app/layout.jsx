import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Hoc/Provider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
  description:
    "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
  openGraph: {
    title: "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
    description:
      "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
    url: "og-image.png",
    siteName: "Dev Portfolio",
    images: [
      {
        url: "og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
    description:
      "Dev Portfolio | MERN Stack Developer, Full Stack Developer & Coder",
    images: ["og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
