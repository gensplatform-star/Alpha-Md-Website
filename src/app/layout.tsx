import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.alphamd.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alpha MD — Patient Health Records & Clinical Workflow Software",
    template: "%s | Alpha MD",
  },
  description:
    "Alpha MD empowers patients with secure digital health records via AMDHA, streamlines clinical workflows with ARHA, and delivers DPDP-verified data compliance for healthcare partners across India, UK, and USA.",
  keywords: [
    "patient health records",
    "clinical workflow software",
    "DPDP compliance India",
    "digital health records app",
    "healthcare technology India",
    "AMDHA health app",
    "ARHA clinical platform",
    "health data management",
    "healthcare data compliance",
    "digital health Mumbai",
  ],
  authors: [{ name: "Alpha MD", url: SITE_URL }],
  creator: "Alpha MD",
  publisher: "Alpha MD",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Alpha MD",
    title: "Alpha MD — Patient Health Records & Clinical Workflow Software",
    description:
      "Empowering patients with AMDHA, enabling clinicians with ARHA, and delivering DPDP-verified compliance for healthcare partners across India, UK, and USA.",
    images: [
      {
        url: `${SITE_URL}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Alpha MD — Empowering Patients, Enabling Clinicians",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpha MD — Patient Health Records & Clinical Workflow Software",
    description:
      "Empowering patients with AMDHA, enabling clinicians with ARHA, and delivering DPDP-verified compliance for healthcare partners.",
    images: [`${SITE_URL}/logo.png`],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
    shortcut: "/logo.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Alpha MD",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Alpha MD empowers patients with secure digital health records, enables clinicians with workflow automation, and provides DPDP-verified data compliance for healthcare partners.",
  email: "marketing@alphamd.com",
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "London",
      addressCountry: "GB",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Atlanta",
      addressCountry: "US",
    },
  ],
  knowsAbout: [
    "Patient Health Records",
    "Clinical Workflow Automation",
    "DPDP Compliance",
    "Healthcare Data Management",
    "Digital Health Technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--primary)] focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
