"use client";

const CATEGORIES = [
  { id: "all", label: "All Deals", emoji: "🔥" },
  { id: "laptops", label: "Laptops", emoji: "💻" },
  { id: "monitors", label: "Monitors", emoji: "🖥️" },
  { id: "phones", label: "Phones", emoji: "📱" },
  { id: "tablets", label: "Tablets", emoji: "📋" },
  { id: "software", label: "Software", emoji: "💾" },
  { id: "office furniture", label: "Furniture", emoji: "🪑" },
  { id: "printers", label: "Printers", emoji: "🖨️" },
  { id: "headphones", label: "Headphones", emoji: "🎧" },
  { id: "cameras", label: "Cameras", emoji: "📷" },
  { id: "TVs", label: "TVs", emoji: "📺" },
];

interface Props {
  selected: string;
  onChange: (id: string) => void;
}

export default function CategoryPills({ selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {CATEGORIES.map((c) => (
        <button
          key={c.id}
          onClick={() => onChange(c.id)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            selected === c.id
              ? "bg-eofy-gold text-black"
              : "bg-eofy-dark text-slate-300 hover:bg-slate-700 border border-slate-600"
          }`}
        >
          {c.emoji} {c.label}
        </button>
      ))}
    </div>
  );
}
