import Link from "next/link";
import { getSectionCounts, getRecentItems } from "@/lib/content";

const statusColors: Record<string, string> = {
  FINAL: "bg-green-100 text-green-800",
  DRAFT: "bg-yellow-100 text-yellow-800",
  BRIEF: "bg-blue-100 text-blue-800",
  SOP: "bg-purple-100 text-purple-800",
  DOC: "bg-gray-100 text-gray-700",
};

const sectionInfo = [
  {
    key: "blogs",
    label: "Blog Drafts",
    href: "/blogs",
    icon: "✍",
    desc: "All blog drafts, briefs, and finals for STH & STL",
    color: "from-yellow-50 to-amber-50 border-amber-200",
    iconBg: "#c9a84c",
  },
  {
    key: "marketing",
    label: "Marketing",
    href: "/marketing",
    icon: "📣",
    desc: "Content calendars, UGC packages, agency briefs",
    color: "from-blue-50 to-indigo-50 border-blue-200",
    iconBg: "#3b82f6",
  },
  {
    key: "strategy",
    label: "Strategy",
    href: "/strategy",
    icon: "🎯",
    desc: "Full marketing strategies, plans, and brand docs",
    color: "from-emerald-50 to-green-50 border-emerald-200",
    iconBg: "#10b981",
  },
  {
    key: "audits",
    label: "Audits & SEO",
    href: "/audits",
    icon: "🔍",
    desc: "Site audits, SEO strategy, competitor analysis",
    color: "from-red-50 to-rose-50 border-red-200",
    iconBg: "#ef4444",
  },
  {
    key: "memory",
    label: "Memory & State",
    href: "/memory",
    icon: "🧠",
    desc: "Live workspace state and durable memory",
    color: "from-purple-50 to-violet-50 border-purple-200",
    iconBg: "#8b5cf6",
  },
];

const categoryHref: Record<string, string> = {
  Blog: "/blogs",
  Marketing: "/marketing",
  Strategy: "/strategy",
  Audit: "/audits",
  Memory: "/memory",
};

export default function DashboardPage() {
  const counts = getSectionCounts();
  const recent = getRecentItems(5);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Jarvis Knowledge Browser
        </h1>
        <p className="text-gray-500 text-lg">
          Browse all workspace content — blogs, marketing, strategy, audits, and memory.
        </p>
      </div>

      {/* Section cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {sectionInfo.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            className={`block rounded-xl border bg-gradient-to-br ${s.color} p-5 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                style={{ backgroundColor: s.iconBg, color: "#fff" }}
              >
                {s.icon}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{s.label}</div>
                <div className="text-sm text-gray-500">
                  {counts[s.key as keyof typeof counts]} items
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">{s.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent items */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recently Modified</h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden shadow-sm">
          {recent.map((item) => (
            <Link
              key={`${item.category}-${item.slug}`}
              href={`${categoryHref[item.category] || "/"}/${item.slug}`}
              className="flex items-start gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-medium text-gray-900 text-sm">{item.title}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[item.status] || statusColors.DOC}`}
                  >
                    {item.status}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-gray-500 truncate">{item.excerpt}</p>
              </div>
              <div className="text-xs text-gray-400 shrink-0 mt-0.5">{item.modifiedAt}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-10 text-center text-xs text-gray-400">
        Jarvis Knowledge Browser · SalesTaxHelper.com workspace ·{" "}
        {new Date().getFullYear()}
      </div>
    </div>
  );
}
