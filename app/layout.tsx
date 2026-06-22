import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jarvis Knowledge Browser",
  description: "Browse all workspace content — STH, STL, marketing, audits, and more.",
};

const navLinks = [
  { href: "/", label: "Dashboard", icon: "⊞" },
  { href: "/blogs", label: "Blog Drafts", icon: "✍" },
  { href: "/marketing", label: "Marketing", icon: "📣" },
  { href: "/strategy", label: "Strategy", icon: "🎯" },
  { href: "/audits", label: "Audits & SEO", icon: "🔍" },
  { href: "/memory", label: "Memory & State", icon: "🧠" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 min-h-screen`}>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside
            className="w-64 min-h-screen flex-shrink-0 flex flex-col"
            style={{ backgroundColor: "#1a2332" }}
          >
            {/* Logo */}
            <div className="px-6 py-6 border-b border-white/10">
              <Link href="/" className="block">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-bold"
                    style={{ backgroundColor: "#c9a84c", color: "#1a2332" }}
                  >
                    J
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm leading-tight">Jarvis</div>
                    <div className="text-xs leading-tight" style={{ color: "#c9a84c" }}>
                      Knowledge Browser
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 py-6">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors hover:bg-white/10"
                    >
                      <span className="text-base w-5 text-center">{link.icon}</span>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10">
              <p className="text-xs text-gray-500">SalesTaxHelper.com</p>
              <p className="text-xs text-gray-600">Jarvis Workspace</p>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
