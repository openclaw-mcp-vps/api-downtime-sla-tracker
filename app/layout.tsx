import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Downtime SLA Tracker – Track API SLA Violations Automatically",
  description: "Monitors third-party API uptime and automatically calculates SLA credits you're owed. Built for CTOs and DevOps teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="902e3728-d6ca-48e1-a7e9-4032b6738ff1"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
