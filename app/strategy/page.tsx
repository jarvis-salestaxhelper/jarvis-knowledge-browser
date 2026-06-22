import { getStrategy } from "@/lib/content";
import ContentCard from "@/components/ContentCard";

export default function StrategyPage() {
  const items = getStrategy();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🎯</span>
          <h1 className="text-3xl font-bold text-gray-900">Strategy & Brand</h1>
        </div>
        <p className="text-gray-500">
          Full marketing strategies, plans, and brand documents. {items.length} documents.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No strategy files found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <ContentCard key={item.slug} item={item} basePath="/strategy" />
          ))}
        </div>
      )}
    </div>
  );
}
