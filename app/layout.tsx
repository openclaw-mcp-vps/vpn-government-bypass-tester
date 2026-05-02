import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VPN Bypass Tester – Real-Time Government Censorship Reports",
  description: "Crowdsourced platform that tests and rates VPN services' ability to bypass government censorship in different countries."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1af6b336-7d44-472d-8a51-db3e4455c9ef"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
