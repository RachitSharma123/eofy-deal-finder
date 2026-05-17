import type { Deal } from "@/lib/claude";

interface Props {
  deal: Deal;
}

function ScoreDots({ score }: { score: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i < score ? "bg-eofy-gold" : "bg-slate-600"}`}
        />
      ))}
    </div>
  );
}

export default function DealCard({ deal }: Props) {
  const savings = deal.wasPrice && deal.price ? deal.wasPrice - deal.price : null;

  return (
    <div className="bg-eofy-card border border-slate-700 rounded-xl p-4 flex flex-col gap-3 hover:border-eofy-gold/50 transition-all group">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-400 mb-1">{deal.retailerLogo}</p>
          <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 group-hover:text-eofy-gold transition-colors">
            {deal.title}
          </h3>
        </div>
        {deal.discountPct && (
          <span className="shrink-0 bg-eofy-orange text-white text-xs font-bold px-2 py-1 rounded-lg">
            -{deal.discountPct}%
          </span>
        )}
      </div>

      <div className="flex items-end gap-2">
        {deal.price ? (
          <>
            <span className="text-2xl font-bold text-white">${deal.price.toLocaleString()}</span>
            {deal.wasPrice && (
              <span className="text-slate-500 text-sm line-through mb-0.5">
                ${deal.wasPrice.toLocaleString()}
              </span>
            )}
            {savings && savings > 0 && (
              <span className="text-green-400 text-xs mb-0.5">save ${savings.toLocaleString()}</span>
            )}
          </>
        ) : (
          <span className="text-slate-400 text-sm">Price on site</span>
        )}
      </div>

      <p className="text-slate-400 text-xs leading-relaxed">{deal.summary}</p>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 mb-1">Value score</p>
          <ScoreDots score={deal.valueScore ?? 0} />
        </div>
        {deal.taxDeductible && (
          <span className="text-xs bg-green-900/40 text-green-400 border border-green-800 px-2 py-0.5 rounded-full">
            ✓ Tax deductible
          </span>
        )}
      </div>

      {deal.taxDeductible && deal.taxNote && (
        <p className="text-xs text-green-500/70 leading-tight">{deal.taxNote}</p>
      )}

      <a
        href={deal.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto w-full text-center bg-eofy-gold hover:bg-yellow-400 text-black font-bold text-sm py-2.5 rounded-lg transition-colors"
      >
        View Deal →
      </a>
    </div>
  );
}
