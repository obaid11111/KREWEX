import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import UmamiAnalytics from "@/components/UmamiAnalytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KREWEX | The Centralized Infrastructure for Global Human Capital",
  description: "KREWEX is the master data exchange connecting verified human capital with the world's most critical mega-projects.",
  metadataBase: new URL("https://krewex.com"),
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "KREWEX",
    url: "https://krewex.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://krewex.com/#organization',
    name: 'Krewex Technologies Private Limited',
    legalName: 'Krewex Technologies Private Limited',
    url: 'https://krewex.com/',
    logo: 'https://krewex.com/logo.png',
    email: 'info@krewex.com',
    sameAs: [
      'https://linkedin.com/company/krewexco',
      'https://x.com/KREWEXC0',
      'https://facebook.com/krewexco',
      'https://instagram.com/krewexco'
    ],
    founder: {
      '@type': 'Person',
      name: 'Obaidur Rahman',
      jobTitle: 'Founder & CEO',
      url: 'https://www.linkedin.com/in/obaidur-rahman-gcc',
      image: 'https://krewex.com/obaidur-rahman.jpg',
      sameAs: [
        'https://www.linkedin.com/in/obaidur-rahman-gcc'
      ]
    },
    subOrganization: [
      {
        "@type": "Organization",
        "name": "Taj HR Services",
        "url": "https://tajhrservices.com"
      },
      {
        "@type": "Organization",
        "name": "Aegis Krew International",
        "url": "https://aegiskrew.com"
      },
      {
        "@type": "Organization",
        "name": "Mahad Manpower Consultant",
        "url": "https://www.mahadmanpowers.co.in"
      },
      {
        "@type": "Organization",
        "name": "Neuraforge Tech",
        "url": "https://neuraforge.tech"
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased bg-[#020617]`}>
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <UmamiAnalytics />
        {children}
      </body>
    </html>
  );
}
