import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../../data/publicContent';

export const GlossarySection: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="py-24 sm:py-28 bg-[#F4F2ED] border-t border-[#27333A]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
              PLAIN-ENGLISH GLOSSARY
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-[1.1] text-[#27333A]">
              Shared language for clinicians and industry.
            </h2>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="h-4 w-4 text-[#617B86] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g. NDA, staged)..."
              aria-label="Search glossary terms"
              className="w-full rounded-[8px] border border-[#27333A]/18 bg-[#FFFFFF] pl-10 pr-9 py-2.5 text-[13.5px] text-[#27333A] placeholder:text-[#39454B]/50 focus:border-[#617B86] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#39454B]/60 hover:text-[#27333A]"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[10px] border border-[#27333A]/12 bg-[#FFFFFF] p-10 text-center">
            <p className="text-[14px] text-[#39454B]">
              No glossary terms match “{query}”. Try searching for “vault”, “NDA”, or “anonymous”.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-1 border-t border-[#27333A]/12">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="py-6 border-b border-[#27333A]/12 flex flex-col justify-between"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[21px] text-[#27333A]">{item.term}</h3>
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#617B86] font-semibold shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="mt-2.5 text-[14px] text-[#39454B] leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
