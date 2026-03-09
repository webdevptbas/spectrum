import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/component/Footer";
import ResponsiveHeader from "./ResponsiveHeader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spectrum Optics",
  description:
    "Discover refined performance with Spectrum. Eyewear that combines elegance, comfort, and modern sport design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased flex flex-col min-h-screen`}
      >
        <ResponsiveHeader>{children}</ResponsiveHeader>
        <Footer />
      </body>
    </html>
  );
}
