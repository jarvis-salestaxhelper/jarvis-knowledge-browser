"use client";
import Link from "next/link";
import { ContentItem } from "@/lib/content";

const statusColors: Record<string, string> = {
  FINAL: "bg-green-100 text-green-800",
  DRAFT: "bg-yellow-100 text-yellow-800",
  BRIEF: "bg-blue-100 text-blue-800",
  SOP: "bg-purple-100 text-purple-800",
  DOC: "bg-gray-100 text-gray-700",
};

export default function ContentCard({
  item,
  basePath,
}: {
  item: ContentItem;
  basePath: string;
}) {
  return (
    <Link
      href={`${basePath}/${item.slug}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug flex-1">
          {item.title}
        </h3>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
            statusColors[item.status] || statusColors.DOC
          }`}
        >
          {item.status}
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3 line-clamp-3">{item.excerpt}</p>
      <div className="flex items-center gap-3 text-xs text-gray-400">
        <span>{item.wordCount.toLocaleString()} words</span>
        <span>·</span>
        <span>{item.modifiedAt}</span>
        <span>·</span>
        <span className="font-mono text-gray-400 truncate max-w-32">{item.filename}</span>
      </div>
    </Link>
  );
}
