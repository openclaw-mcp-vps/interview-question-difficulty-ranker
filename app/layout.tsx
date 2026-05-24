import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Question Difficulty Ranker",
  description: "Ranks coding interview questions by difficulty using AI. Get success rates and detailed breakdowns for technical recruiters and engineering managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45746347-2385-4539-8dab-b14ca1422f83"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
