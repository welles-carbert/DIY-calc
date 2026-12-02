import React, { useState, useEffect } from 'react';
import { PaintPage } from './components/PaintPage';
import { TilePage } from './components/TilePage';
import { ConcretePage } from './components/ConcretePage';
import { FencePage } from './components/FencePage';
import { GuidePage } from './components/GuidePage';
import { HomePage, TrustPage, PageId } from './components/HomeAndTrustPages';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page') as PageId | null;
    if (
      pageParam &&
      [
        'home',
        'paint',
        'tile',
        'concrete',
        'fence',
        'guide',
        'about',
        'contact',
        'disclosure',
        'privacy',
      ].includes(pageParam)
    ) {
      setActivePage(pageParam);
    }
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 font-sans">
      {/* Top Bar Contract: Brand Wordmark + at most 5 links (Paint, Tile, Concrete, Fence, How to measure) */}
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-lg font-bold tracking-tight text-stone-900 hover:text-amber-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            DIY Project Calculators
          </button>

          <nav
            aria-label="Primary calculators and guide"
            className="flex flex-wrap items-center gap-5 sm:gap-6 text-sm font-medium text-stone-700"
          >
            <button
              type="button"
              onClick={() => navigate('paint')}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'paint'
                  ? 'text-amber-900 underline underline-offset-4 font-semibold'
                  : ''
              }`}
            >
              Paint
            </button>
            <button
              type="button"
              onClick={() => navigate('tile')}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'tile'
                  ? 'text-amber-900 underline underline-offset-4 font-semibold'
                  : ''
              }`}
            >
              Tile
            </button>
            <button
              type="button"
              onClick={() => navigate('concrete')}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'concrete'
                  ? 'text-amber-900 underline underline-offset-4 font-semibold'
                  : ''
              }`}
            >
              Concrete
            </button>
            <button
              type="button"
              onClick={() => navigate('fence')}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'fence'
                  ? 'text-amber-900 underline underline-offset-4 font-semibold'
                  : ''
              }`}
            >
              Fence
            </button>
            <button
              type="button"
              onClick={() => navigate('guide')}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'guide'
                  ? 'text-amber-900 underline underline-offset-4 font-semibold'
                  : ''
              }`}
            >
              How to measure
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'paint' && <PaintPage />}
        {activePage === 'tile' && <TilePage />}
        {activePage === 'concrete' && <ConcretePage />}
        {activePage === 'fence' && <FencePage />}
        {activePage === 'guide' && <GuidePage onNavigate={navigate} />}
        {(activePage === 'about' ||
          activePage === 'contact' ||
          activePage === 'disclosure' ||
          activePage === 'privacy') && <TrustPage type={activePage} />}
      </main>

      {/* Footer with all 4 trust pages linked */}
      <footer className="border-t border-stone-200 bg-stone-50 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <div>
            <span className="font-semibold text-stone-800">DIY Project Calculators</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Plain-English material calculators for home projects</span>
          </div>
          <nav aria-label="Trust and legal pages" className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('about')}
              className="hover:text-stone-900 underline cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="hover:text-stone-900 underline cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => navigate('disclosure')}
              className="hover:text-stone-900 underline cursor-pointer"
            >
              Affiliate Disclosure
            </button>
            <button
              type="button"
              onClick={() => navigate('privacy')}
              className="hover:text-stone-900 underline cursor-pointer"
            >
              Privacy Policy
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
