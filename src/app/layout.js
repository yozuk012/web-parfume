// src/app/layout.js

import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Maison de Parfum — Seni dalam setiap aroma",
  description:
    "Maison de Parfum — rumah parfum dengan racikan aroma yang personal dan berkarakter.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${jakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}