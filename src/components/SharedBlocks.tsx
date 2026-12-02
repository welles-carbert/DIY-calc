import React from 'react';

export function AdSpot({ label = 'AD SPOT' }: { label?: string }) {
  return (
    <div
      className="my-8 py-4 px-4 border border-dashed border-stone-300 bg-stone-50/70 text-center text-xs text-stone-500 tracking-wide"
      aria-label="Advertisement placeholder"
    >
      {/* AD SPOT */}
      <span>{label} — Reserved display slot (between sections, never inside calculators)</span>
    </div>
  );
}

export function AffiliateDisclosureBox() {
  return (
    <div className="mb-4 p-3.5 bg-stone-100/80 border border-stone-200 rounded text-xs text-stone-700 leading-relaxed">
      {/* AFFILIATE LINK DISCLOSURE BOX */}
      <strong>Disclosure:</strong> Some tool links below are affiliate links. If you choose to buy through them, we may earn a small commission at no extra cost to you. We always list free or low-cost options first where there is one.
    </div>
  );
}

export interface AffiliateToolItem {
  name: string;
  tier: string; // e.g. "Free / On-hand first" or "Standard store pick"
  whyItMatters: string;
  affiliateUrl?: string;
}

export function WhatYouNeedList({
  title = "What you'll need for the job",
  items,
}: {
  title?: string;
  items: AffiliateToolItem[];
}) {
  return (
    <section className="mt-10 pt-8 border-t border-stone-200">
      <h2 className="text-xl font-semibold text-stone-900 mb-3">{title}</h2>
      <AffiliateDisclosureBox />
      <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-stone-700">{item.name}</span>
                <span aria-hidden="true">·</span>
                <span>{item.tier}</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                {item.whyItMatters}
              </p>
            </div>
            {item.affiliateUrl ? (
              <div className="shrink-0">
                {/* AFFILIATE LINK */}
                <a
                  href={item.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-block px-3.5 py-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded hover:bg-amber-100 transition-colors whitespace-nowrap"
                >
                  Check current price
                </a>
              </div>
            ) : (
              <div className="shrink-0">
                <span className="text-xs text-stone-500 whitespace-nowrap">
                  Use what you already own
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
