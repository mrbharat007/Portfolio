import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeContext";

export const metadata: Metadata = {
  title: "Bharat Pratap Singh | B.Tech CSE (AIML) & Web Developer",
  description:
    "Personal portfolio of Bharat Pratap Singh - B.Tech in CSE specializing in AIML at GLA University, Mathura. Experienced in Python, Machine Learning, Web Development, SQL/DBMS, and Microsoft Azure.",
  keywords: [
    "Bharat Pratap Singh",
    "GLA University",
    "AIML Student",
    "Web Developer",
    "Machine Learning Engineer",
    "Python Developer",
    "Azure AZ-900",
    "Portfolio",
  ],
  authors: [{ name: "Bharat Pratap Singh" }],
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: "/profile.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-indigo-500 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
