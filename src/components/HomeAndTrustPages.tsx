import React, { useState } from 'react';

export type PageId =
  | 'home'
  | 'paint'
  | 'tile'
  | 'concrete'
  | 'fence'
  | 'guide'
  | 'about'
  | 'contact'
  | 'disclosure'
  | 'privacy';

export function HomePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="space-y-8 max-w-3xl">
      <header className="border-b border-stone-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          Free DIY project calculators and plain-English measuring guides
        </h1>
        <p className="mt-2 text-sm sm:text-base text-stone-600">
          Fast material counts for homeowners and renters standing in a room or a hardware store aisle who need to know how much to buy before they pay.
        </p>
      </header>

      <section aria-label="Calculators and guides list" className="space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-stone-500 mb-3">
            Project Calculators
          </h2>
          <ul className="divide-y divide-stone-200 border-t border-b border-stone-200">
            <li className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('paint')}
                  className="text-base font-semibold text-amber-900 hover:underline text-left"
                >
                  Paint Calculator
                </button>
                <p className="text-sm text-stone-600 mt-0.5">
                  Walls and ceiling, minus doors and windows, with coats and primer rounded up the way paint is sold in gallons and quarts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('paint')}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 underline shrink-0"
              >
                Open calculator →
              </button>
            </li>

            <li className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('tile')}
                  className="text-base font-semibold text-amber-900 hover:underline text-left"
                >
                  Tile Calculator
                </button>
                <p className="text-sm text-stone-600 mt-0.5">
                  Floor or wall tile in square feet, individual tiles, and boxes to buy, with waste allowance for straight, diagonal, or herringbone cuts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tile')}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 underline shrink-0"
              >
                Open calculator →
              </button>
            </li>

            <li className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('concrete')}
                  className="text-base font-semibold text-amber-900 hover:underline text-left"
                >
                  Concrete Calculator
                </button>
                <p className="text-sm text-stone-600 mt-0.5">
                  Slabs, footings, or post holes in cubic yards and 80 lb, 60 lb, or 50 lb bags, plus when ready-mix makes more sense than bags.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('concrete')}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 underline shrink-0"
              >
                Open calculator →
              </button>
            </li>

            <li className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('fence')}
                  className="text-base font-semibold text-amber-900 hover:underline text-left"
                >
                  Fence Calculator
                </button>
                <p className="text-sm text-stone-600 mt-0.5">
                  4×4 posts, 2×4 horizontal rails, vertical pickets, and post-hole concrete from total length, post spacing, height, and gates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('fence')}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 underline shrink-0"
              >
                Open calculator →
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-stone-500 mb-3">
            Measuring Guide
          </h2>
          <ul className="divide-y divide-stone-200 border-t border-b border-stone-200">
            <li className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('guide')}
                  className="text-base font-semibold text-amber-900 hover:underline text-left"
                >
                  Before You Buy: How to Measure Any Room or Yard
                </button>
                <p className="text-sm text-stone-600 mt-0.5">
                  Measuring tools, how to split L-shaped rooms into rectangles, how much extra material to buy, and when to ask the store desk to check your numbers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 underline shrink-0"
              >
                Read guide →
              </button>
            </li>
          </ul>
        </div>

        <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
          <div>
            Also deployed as standalone plain HTML/CSS/JS static files in <code className="px-1.5 py-0.5 bg-stone-100 border border-stone-200 rounded">/docs/</code> for GitHub Pages.
          </div>
          <a
            href="/docs/index.html"
            className="font-medium text-amber-900 underline hover:text-amber-950"
          >
            View static /docs/index.html version
          </a>
        </div>
      </section>
    </div>
  );
}

export function TrustPage({ type }: { type: 'about' | 'contact' | 'disclosure' | 'privacy' }) {
  const [contactName, setContactName] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (type === 'about') {
    return (
      <article className="max-w-2xl space-y-4 text-stone-800 leading-relaxed">
        <h1 className="text-2xl font-bold text-stone-900 border-b border-stone-200 pb-3">
          About This Site
        </h1>
        <p className="text-sm sm:text-base">
          We built these calculators for homeowners and renters who are halfway through a weekend project—standing in an empty bedroom with a tape measure or in a hardware store aisle staring at pallets of tile and concrete—and just need an honest, clear count of what to put on the cart.
        </p>
        <p className="text-sm sm:text-base">
          Every calculator shows the product coverage assumptions (square feet per gallon of paint, box coverage for tile, cubic feet per bag of concrete, and actual picket width for fencing) and lets you edit them to match the label on the shelf in front of you. Under every calculator, we write out the formula in plain words with a worked example so you can double-check the numbers yourself.
        </p>
      </article>
    );
  }

  if (type === 'contact') {
    return (
      <article className="max-w-2xl space-y-5 text-stone-800 leading-relaxed">
        <h1 className="text-2xl font-bold text-stone-900 border-b border-stone-200 pb-3">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base">
          Spotted a formula edge case, a manufacturer coverage change, or a question we should add to one of the explainers? Send a note below or email <span className="font-medium">editor@diyprojectcalculators.example</span>.
        </p>

        {submitted ? (
          <div className="p-4 bg-stone-100 border border-stone-300 rounded text-sm text-stone-900">
            Thanks for your note, <strong>{contactName || 'friend'}</strong>. We review calculator feedback weekly.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (contactMessage.trim()) setSubmitted(true);
            }}
            className="space-y-4 bg-white border border-stone-200 p-5 rounded"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-stone-700 mb-1">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded"
              />
            </div>
            <div>
              <label htmlFor="contact-msg" className="block text-xs font-medium text-stone-700 mb-1">
                Question or correction
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-stone-900 rounded hover:bg-stone-800"
            >
              Send feedback
            </button>
          </form>
        )}
      </article>
    );
  }

  if (type === 'disclosure') {
    return (
      <article className="max-w-2xl space-y-4 text-stone-800 leading-relaxed">
        <h1 className="text-2xl font-bold text-stone-900 border-b border-stone-200 pb-3">
          Affiliate Disclosure
        </h1>
        <p className="text-sm sm:text-base">
          At the bottom of our calculators and measuring guide, we include a short list of practical tools each job takes. Wherever there is a free or household alternative (like using a scrap 2×4 to screed concrete or cardboard templates for tile cuts), we list that option first.
        </p>
        <p className="text-sm sm:text-base">
          When we link to tools on Amazon or hardware retailers, those links are affiliate links. As an Amazon Associate, we earn from qualifying purchases at no additional cost to you. We never write fixed prices onto the page because hardware prices shift daily—use the "Check current price" button to see current retailer pricing.
        </p>
      </article>
    );
  }

  return (
    <article className="max-w-2xl space-y-4 text-stone-800 leading-relaxed">
      <h1 className="text-2xl font-bold text-stone-900 border-b border-stone-200 pb-3">
        Privacy Policy
      </h1>
      <p className="text-sm sm:text-base">
        All room, slab, tile, and fence calculations run directly in your browser using plain arithmetic. We do not send your project measurements to any server or store personal data from the calculators.
      </p>
      <p className="text-sm sm:text-base">
        Display ad slots and external affiliate retailers (such as Amazon.com) may use standard cookies when you view ads or click an outbound "Check current price" link to attribute a referral. You can clear or block third-party cookies at any time in your browser settings.
      </p>
    </article>
  );
}
