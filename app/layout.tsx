import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { siteName, siteUrl } from "@/lib/site";
import { Footer } from "./components/footer";
import { NavigationProgress } from "./components/navigation-progress";
import { Navbar } from "./components/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Organic Diet | Practical Nutrition & Healthy Living",
    template: "%s | Organic Diet",
  },
  description:
    "Explore practical, evidence-informed nutrition guidance, balanced meal ideas, natural foods, and realistic habits for healthier everyday living.",
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    title: "Organic Diet | Practical Nutrition & Healthy Living",
    description:
      "Practical nutrition education, balanced food guidance, and realistic healthy-living habits for everyday life.",
    url: "/",
    images: [{ url: "/logo.png", alt: "Organic Diet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Organic Diet | Practical Nutrition & Healthy Living",
    description:
      "Practical nutrition education and realistic healthy-living guidance for everyday life.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "lDWNEs4shcweZlbqbhsRClv1TiwOzTx3pccJmzHbbzU",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NavigationProgress />
        <Navbar />
        {children}
        <Footer />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window,document,"clarity","script","zmh4vgiyk2");`}
        </Script>
      </body>
    </html>
  );
}
