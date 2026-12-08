import type { Metadata } from "next";
import "./globals.css";

const URL = "https://hady-portfolio.pages.dev/";
const DESC =
  "APIs, databases and the services behind real interfaces. Node.js · Laravel · SQL.";

export const metadata: Metadata = {
  title: "Hady Sleam — Full Stack Developer | Node.js · Laravel · SQL",
  description:
    "Hady Sleam, full stack developer from Egypt. APIs, databases and the services behind real interfaces. Node.js, Laravel, SQL. Real backends, honest demos.",
  keywords: [
    "Hady Sleam",
    "full stack developer",
    "Node.js developer",
    "Laravel developer",
    "SQL",
    "REST API",
    "freelance backend Egypt",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: URL },
  openGraph: {
    title: "Hady Sleam — Full Stack Developer",
    description: DESC,
    url: URL,
    images: [`${URL}images/og-cover.jpg`],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hady Sleam — Full Stack Developer",
    description: DESC,
    images: [`${URL}images/og-cover.jpg`],
  },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  other: { "theme-color": "#08090b" },
};

const FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=Cairo:wght@400;600;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";

// Runs before paint: restores language and motion preferences the way the live site does.
const INIT = `try{
var r=matchMedia("(prefers-reduced-motion: reduce)").matches;
var c=localStorage.getItem("motion");
var d=document.documentElement;
d.dataset.motion=(c==="on"||c==="off")?c:(r?"off":"on");
d.classList.add("js");
var l=localStorage.getItem("lang");
if(l==="ar"){d.lang="ar";d.dir="rtl";}else{d.lang="en";d.dir="ltr";}
setTimeout(function(){d.classList.add("no-anim");},4000);
}catch(e){document.documentElement.classList.add("no-anim");}`;

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hady Sleam",
  jobTitle: "Full Stack Developer",
  url: URL,
  image: `${URL}images/og-cover.jpg`,
  email: "mailto:hadysleam@gmail.com",
  knowsAbout: ["Node.js", "Laravel", "PHP", "SQL", "REST APIs", "PostgreSQL", "SQLite"],
  sameAs: [
    "https://github.com/hadysleam-afk",
    "https://www.linkedin.com/in/hady-sleam/",
    "https://www.youtube.com/@HadyBuilds",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <script dangerouslySetInnerHTML={{ __html: INIT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }}
        />
        {children}
      </body>
    </html>
  );
}
