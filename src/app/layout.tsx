import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Hydrobip - Rappels d'hydratation",
  description:
    "Configure des bips sonores depuis ton navigateur pour ne plus oublier de boire régulièrement."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="bg-slate-950">
      <body className={`${spaceGrotesk.variable} min-h-screen antialiased text-slate-100`}>
        <div id="hydro-background" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
