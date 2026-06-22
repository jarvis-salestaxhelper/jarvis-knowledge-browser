import { getMarketing } from "@/lib/content";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const items = getMarketing();
  return items.map((item) => ({ slug: item.slug }));
}

const statusColors: Record<string, string> = {
  FINAL: "bg-green-100 text-green-800",
  DRAFT: "bg-yellow-100 text-yellow-800",
  BRIEF: "bg-blue-100 text-blue-800",
  SOP: "bg-purple-100 text-purple-800",
  DOC: "bg-gray-100 text-gray-700",
};

export default async function MarketingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const items = getMarketing();
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link
        href="/marketing"
        className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 mb-6"
      >
        ← Back to Marketing
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
              statusColors[item.status] || statusColors.DOC
            }`}
          >
            {item.status}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>{item.wordCount.toLocaleString()} words</span>
          <span>·</span>
          <span>Modified {item.modifiedAt}</span>
          <span>·</span>
          <code className="text-xs bg-gray-100 px-2 py-0.5 rounded">{item.filename}</code>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <MarkdownRenderer content={item.content} />
      </div>
    </div>
  );
}
