import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ToastProvider } from "@/components/toast-provider";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Arsh Enterprise | Premium Electric & Multi-Brand Scooter Dealership",
  description:
    "Explore Kolkata's premier electric scooter dealership. Browse OLA, Ather, TVS, Chetak and Hero electric scooters with full specifications, instant test ride booking, and genuine warranty.",
  keywords: [
    "Arsh Enterprise",
    "electric scooter dealership",
    "OLA scooter dealer",
    "Ather electric Kolkata",
    "TVS iQube",
    "Bajaj Chetak",
    "EV scooters India",
  ],
  openGraph: {
    title: "Arsh Enterprise | Electric Scooter Dealership",
    description:
      "Browse premium electric scooters with certified range, smart features, and official dealership warranty.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-offwhite text-darktext min-h-screen flex flex-col antialiased">
        <SmoothScroll />
        <ToastProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
