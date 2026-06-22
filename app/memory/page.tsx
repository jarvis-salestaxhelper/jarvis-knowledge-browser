import { getMemory } from "@/lib/content";
import ContentCard from "@/components/ContentCard";

export default function MemoryPage() {
  const items = getMemory();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🧠</span>
          <h1 className="text-3xl font-bold text-gray-900">Memory & State</h1>
        </div>
        <p className="text-gray-500">
          Live workspace state and durable memory. {items.length} documents.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-400 text-center py-16">No memory files found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <ContentCard key={item.slug} item={item} basePath="/memory" />
          ))}
        </div>
      )}
    </div>
  );
}
