import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://portfolio10-six.vercel.app";
const SITE_TITLE = "Shubhang Singh | Full-Stack Developer & AI Engineer";
const SITE_DESCRIPTION =
  "Portfolio of Shubhang Singh, Computer Science & Engineering student at IIIT Naya Raipur, building full-stack web applications, multi-agent AI systems, and algorithmic solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shubhang Singh Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
    images: [
      {
        url: "/ProjectImages/Portfolio_image.png",
        width: 1896,
        height: 897,
        alt: "Shubhang Singh — Full-Stack Developer & AI Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/ProjectImages/Portfolio_image.png"],
  },
  verification: {
    google: "sfa0YzrrNqGFB3dnK4wQe1M8uHx3e3qKwPwkcU4oq5Q",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shubhang Singh",
      url: `${SITE_URL}/`,
      jobTitle: "Full-Stack Developer & AI Engineer",
      description:
        "Computer Science Engineering student at IIIT Naya Raipur focused on full-stack development, AI systems, and competitive programming.",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "IIIT Naya Raipur",
      },
      sameAs: [
        "https://github.com/shubh-a11y",
        "https://www.linkedin.com/in/shubhang-singh-28663b317/",
        "https://leetcode.com/u/shubh65432/",
        "https://www.geeksforgeeks.org/profile/singhshubh7qz4?tab=activity",
        "https://codeforces.com/profile/singhshubhang",
        "https://codolio.com/profile/Shubh_10/problemSolving",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Shubhang Singh Portfolio",
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
