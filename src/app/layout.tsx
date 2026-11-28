import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexora AI — An Intelligent Digital Innovation Platform",
  description:
    "Nexora AI helps students and freelancers turn ideas into real digital projects with smart AI tools: idea generator, content creator, code assistant, project planner, career guidance and document summarizer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
