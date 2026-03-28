import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import LenisWrapper from "@/components/useLenis";
import SidebarMenu from "@/components/Sidebar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://Azenji.com"), // put your domain here later
  title: {
    default: "Azenji — Premium Hoodies & T-Shirts",
    template: "%s | Azenji",
  },
  description:
    "Azenji offers premium quality hoodies and t-shirts with modern minimalist design. Shop luxury streetwear with fast delivery and high-quality fabric.",
  keywords: [
    "Azenji",
    "streetwear",
    "hoodies",
    "t-shirts",
    "minimal clothing",
    "premium fashion",
    "luxury basics",
  ],
  openGraph: {
    title: "Azenji — Premium Hoodies & T-Shirts",
    description:
      "Discover premium hoodies and t-shirts from Azenji. Modern, minimal, and luxurious streetwear.",
    url: "https://Azenji.com",
    siteName: "Azenji",
    images: [
      {
        url: "/og-image.jpg", // create later
        width: 1200,
        height: 630,
        alt: "Azenji Clothing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: "/Logo/22.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
           <Navbar /> 
          {/*  <SidebarMenu /> */}
        {children}
        <LenisWrapper />
      </body>
    </html>
  );
}
