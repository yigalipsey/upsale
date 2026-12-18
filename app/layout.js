import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

export const metadata = {
  metadataBase: new URL("https://upsaleil.com"),
  title: {
    default: "Upsale | המומחים במכירות במיקור חוץ",
    template: "%s | Upsale",
  },
  description:
    "הרחיבו את צוות המכירות שלכם עם מיקור חוץ איכותי! אנו מספקים צוותי מכירות מקצועיים עם ניהול צמוד, תסריטי שיחה מותאמים אישית וסדנאות מכירה קבועות.",
  keywords: [
    "מיקור חוץ מכירות",
    "צוות מכירות חיצוני",
    "שירותי מכירות",
    "ניהול מכירות",
    "תסריטי שיחה",
    "סדנאות מכירה",
    "הרחבת עסק",
    "מכירות מקצועיות",
  ],
  authors: [{ name: "Upsale Team" }],
  creator: "Upsale",
  publisher: "Upsale",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: "https://upsaleil.com",
    siteName: "Upsale",
    title: "Upsale | המומחים במכירות במיקור חוץ",
    description:
      "הרחיבו את צוות המכירות שלכם עם מיקור חוץ איכותי! אנו מספקים צוותי מכירות מקצועיים עם ניהול צמוד, תסריטי שיחה מותאמים אישית וסדנאות מכירה קבועות.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Upsale - מיקור חוץ מכירות",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upsale | המומחים במכירות במיקור חוץ",
    description: "הרחיבו את צוות המכירות שלכם עם מיקור חוץ איכותי!",
    images: ["/og-image.png"],
    creator: "@upsale",
  },
  alternates: {
    canonical: "https://upsaleil.com",
    languages: {
      "he-IL": "https://upsaleil.com",
      "x-default": "https://upsaleil.com",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <meta name="theme-color" content="#092274" />
        <meta name="color-scheme" content="light" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link
          rel="preload"
          href="/fonts/ibm-plex-sans-hebrew-hebrew-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/karantina-hebrew-700-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/images/hero.avif" as="image" />
        <link rel="preload" href="/images/hero-3.avif" as="image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "Upsale",
                  url: "https://upsaleil.com",
                  logo: "https://upsaleil.com/logo.png",
                  email: "office@upsaleil.com",
                  telephone: "+972-53-335-0910",
                  description:
                    "שירותי מכירות במיקור חוץ לעסקים קטנים ובינוניים - צוותי מכירה מקצועיים, תיאום פגישות וסגירת עסקאות",
                  areaServed: { "@type": "Country", name: "Israel" },
                  knowsLanguage: ["he", "en"],
                },
                {
                  "@type": "WebSite",
                  url: "https://upsaleil.com",
                  name: "Upsale",
                  inLanguage: "he-IL",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
