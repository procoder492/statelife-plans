import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar/Navbar";
import { getPlans } from "@/lib/data/plan"; 
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "State Life Plans",
  description: "Automated Generated Plans",
};

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const plans = await getPlans();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--foreground)] antialiased">
        <Navbar plans={plans} />
        <main>{children}</main>
      </body>
    </html>
  );
}