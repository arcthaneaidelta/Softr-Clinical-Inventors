import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bookmark,
  SlidersHorizontal,
  EyeOff,
  ArrowRight,
  X,
} from 'lucide-react';
import { CompanyShell } from './CompanyDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { MEDICAL_CATEGORIES, MEDICAL_SPECIALTIES } from '../../data/mockData';
import { formatDate } from '../../utils/formatters';

const STAGE_ORDER: Record<string, number> = {
  'Pre-clinical Evaluation': 5,
  'Working prototype': 4,
  'Early Bench Prototype': 3,
  'CAD & Engineering Drawings': 2,
  'Concept & Clinical Need': 1,
};

export const CompanyMarketplacePage: React.FC<{ savedOnly?: boolean }> = ({
  savedOnly = false,
}) => {
  const { inventions, currentCompany, toggleSaveInvention, getIntroForPair } = useMarketplace();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [specialty, setSpecialty] = useState('All');
  const [stage, setStage] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'stage' | 'alpha'>('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const published = useMemo(() => {
    return inventions.filter((inv) => {
      if (inv.status !== 'Published') return false;
      if (savedOnly && !currentCompany.savedInventionIds.includes(inv.id)) return false;
      if (category !== 'All' && inv.category !== category) return false;
      if (specialty !== 'All' && inv.specialty !== specialty) return false;
      if (stage !== 'All' && inv.developmentStage !== stage) return false;

      const q = search.trim().toLowerCase();
      if (q) {
        const hay = [
          inv.title,
          inv.category,
          inv.specialty,
          inv.shortDescription,
          inv.clinicalProblem,
          ...inv.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inventions, savedOnly, currentCompany.savedInventionIds, category, specialty, stage, search]);

  const sorted = useMemo(() => {
    const list = [...published];
    if (sortBy === 'newest') {
      list.sort(
        (a, b) =>
          new Date(b.publishedAt || b.submittedAt).getTime() -
          new Date(a.publishedAt || a.submittedAt).getTime()
      );
    } else if (sortBy === 'stage') {
      list.sort(
        (a, b) => (STAGE_ORDER[b.developmentStage] ?? 0) - (STAGE_ORDER[a.developmentStage] ?? 0)
      );
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [published, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setSpecialty('All');
    setStage('All');
  };

  return (
    <CompanyShell title={savedOnly ? 'Saved Inventions' : 'Invention Marketplace'}>
      <div className="pb-6 border-b border-[#27333A]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
            {savedOnly ? 'SHORTLISTED OPPORTUNITIES' : 'ANONYMOUS DISCOVERY MARKETPLACE'}
          </p>
          <h1 className="mt-1 font-sans text-[26px] font-semibold text-[#27333A]">
            {savedOnly ? 'Saved inventions' : 'Explore verified clinical inventions'}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            All clinician identities remain confidential during browsing. Request an introduction
            to connect directly.
          </p>
        </div>
        <span className="text-[12.5px] text-[#617B86] font-medium">
          Showing {sorted.length} listing{sorted.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Search & Filter Bar */}
      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#617B86] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search titles, clinical problems, categories, keywords..."
              aria-label="Search inventions"
              className="w-full rounded-[8px] border border-[#27333A]/18 pl-10 pr-9 py-2.5 text-[13.5px] focus:border-[#617B86] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#39454B]/60 hover:text-[#27333A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="sm:hidden btn-secondary px-4 py-2.5 text-[13px]"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters &amp; Sort
          </button>
        </div>

        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden sm:grid'
          } grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1`}
        >
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="rounded-[8px] border border-[#27333A]/16 bg-[#F4F2ED]/50 px-3 py-2 text-[12.5px] text-[#27333A]"
          >
            <option value="All">All categories</option>
            {MEDICAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            aria-label="Filter by specialty"
            className="rounded-[8px] border border-[#27333A]/16 bg-[#F4F2ED]/50 px-3 py-2 text-[12.5px] text-[#27333A]"
          >
            <option value="All">All clinical areas</option>
            {MEDICAL_SPECIALTIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            aria-label="Filter by development stage"
            className="rounded-[8px] border border-[#27333A]/16 bg-[#F4F2ED]/50 px-3 py-2 text-[12.5px] text-[#27333A]"
          >
            <option value="All">All development stages</option>
            {Object.keys(STAGE_ORDER).map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'stage' | 'alpha')}
            aria-label="Sort listings"
            className="rounded-[8px] border border-[#27333A]/16 bg-[#F4F2ED]/50 px-3 py-2 text-[12.5px] text-[#27333A]"
          >
            <option value="newest">Sort: Recently listed</option>
            <option value="stage">Sort: Most advanced stage</option>
            <option value="alpha">Sort: Title A–Z</option>
          </select>
        </div>
      </div>

      {/* Listings Grid */}
      {sorted.length === 0 ? (
        <div className="mt-8 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-12 text-center">
          <p className="text-[15px] font-medium text-[#27333A]">
            {savedOnly ? 'You have no saved inventions yet.' : 'No inventions match your filters.'}
          </p>
          <div className="mt-4">
            {savedOnly ? (
              <Link to="/company/marketplace" className="btn-primary px-5 py-2.5 text-[13px]">
                Explore the marketplace
              </Link>
            ) : (
              <button
                type="button"
                onClick={clearFilters}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-6 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {sorted.map((inv) => {
            const isSaved = currentCompany.savedInventionIds.includes(inv.id);
            const existingReq = getIntroForPair(inv.id, currentCompany.id);

            return (
              <article
                key={inv.id}
                className="group rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] flex flex-col justify-between overflow-hidden hover:border-[#617B86] hover:-translate-y-[2px] hover:shadow-[0_16px_34px_-18px_rgba(39,51,58,0.22)] transition-all"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                        {inv.specialty}
                      </p>
                      <p className="text-[12px] text-[#39454B]/70 mt-0.5">{inv.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveInvention(currentCompany.id, inv.id)}
                      className={`p-2 rounded-[7px] border transition-colors ${
                        isSaved
                          ? 'border-[#B77D69] bg-[#B77D69]/12 text-[#B77D69]'
                          : 'border-[#27333A]/12 text-[#39454B]/70 hover:text-[#27333A]'
                      }`}
                      aria-label={isSaved ? 'Remove from saved' : 'Save invention'}
                      title={isSaved ? 'Saved' : 'Save listing'}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <Link to={`/company/marketplace/${inv.id}`} className="block mt-3.5">
                    <h2 className="font-sans text-[18px] font-semibold text-[#27333A] group-hover:text-[#617B86] transition-colors">
                      {inv.title}
                    </h2>
                  </Link>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <StatusBadge status={inv.developmentStage} />
                    {existingReq && <StatusBadge status={`Intro ${existingReq.status}`} />}
                  </div>

                  <p className="mt-3.5 text-[13.5px] text-[#39454B] leading-relaxed line-clamp-3">
                    {inv.shortDescription}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#27333A]/8 space-y-1 text-[12px] text-[#39454B]/80">
                    <p className="inline-flex items-center gap-1.5">
                      <EyeOff className="h-3.5 w-3.5 text-[#617B86]" />
                      <strong>Inventor:</strong> Verified clinician inventor
                    </p>
                    <p className="pl-5 text-[#617B86]">Identity: Confidential</p>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-[#F4F2ED]/65 border-t border-[#27333A]/10 flex items-center justify-between">
                  <span className="text-[11.5px] text-[#39454B]/70">
                    Listed {formatDate(inv.publishedAt || inv.submittedAt)}
                  </span>
                  <Link
                    to={`/company/marketplace/${inv.id}`}
                    className="text-[12.5px] font-semibold text-[#27333A] group-hover:text-[#617B86] inline-flex items-center gap-1"
                  >
                    Open dossier
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </CompanyShell>
  );
};
