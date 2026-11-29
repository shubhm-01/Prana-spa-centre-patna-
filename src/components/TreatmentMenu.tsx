import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES,
  TREATMENTS,
  type FilterTabId,
  type Treatment,
  type TreatmentCategoryId,
} from '../data/treatments';
import {
  buildWhatsAppBookingUrl,
  filterTreatments,
  formatInr,
  getCategoryCounts,
} from '../utils/spaLogic';
import { SanctuaryImage } from './SanctuaryImage';

interface TreatmentMenuProps {
  onSelectTreatment: (treatment: Treatment) => void;
}

const FILTER_TABS: Array<{ id: FilterTabId; label: string }> = [
  { id: 'featured', label: 'All Featured' },
  { id: 'relaxation', label: 'Relaxation' },
  { id: 'pain-relief', label: 'Pain Relief' },
  { id: 'aroma-body', label: 'Aroma & Body' },
  { id: 'face-head-foot', label: 'Face & Foot Care' },
];

export function TreatmentMenu({ onSelectTreatment }: TreatmentMenuProps) {
  const [activeTab, setActiveTab] = useState<FilterTabId>('featured');
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');

  const counts = useMemo(() => getCategoryCounts(TREATMENTS), []);
  const visibleTreatments = useMemo(() => filterTreatments(activeTab), [activeTab]);

  const groupedFullCatalog = useMemo(() => {
    const query = catalogSearch.trim().toLowerCase();
    return CATEGORIES.map((cat) => {
      const items = TREATMENTS.filter(
        (t) =>
          t.category === cat.id &&
          (!query ||
            t.name.toLowerCase().includes(query) ||
            t.shortDescription.toLowerCase().includes(query) ||
            t.idealFor.toLowerCase().includes(query))
      );
      return { ...cat, items };
    }).filter((group) => group.items.length > 0);
  }, [catalogSearch]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="treatments" className="py-20 md:py-28 bg-[#F8F5F0]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div className="max-w-[600px]">
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#A8834B] mb-3">
              Curated Wellness Catalog · 26 Rituals
            </p>
            <h2
              className="font-serif font-normal text-[#1F1B18] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.6rem)' }}
            >
              Explore the{' '}
              <em className="italic font-normal text-[#8E6C39]">ritual menu.</em>
            </h2>
          </div>

          <p className="text-[15px] text-[#5C554E] leading-relaxed max-w-[440px]">
            Transparent rates with private AC suite access and freshly sanitized linens included in
            every session. Select a category below or inspect any treatment for full details.
          </p>
        </motion.div>

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Treatment categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-8 border-b border-[#E5DDD0]"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const tabCount =
              tab.id === 'featured'
                ? counts.featured
                : counts[tab.id as TreatmentCategoryId];

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2.5 rounded-full text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8834B] ${
                  isActive ? 'text-[#F8F5F0]' : 'text-[#5C554E] hover:text-[#1F1B18]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-[#1C1917]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-[#E5C99B]' : 'text-[#5C554E]/75'
                    }`}
                  >
                    ({tabCount})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Category context subtitle when viewing a specific category */}
        {activeCategoryMeta && (
          <p className="text-[14px] text-[#5C554E] mb-7">{activeCategoryMeta.subtitle}</p>
        )}

        {/* Editorial Treatment Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            data-testid="treatment-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          >
            {visibleTreatments.map((treatment) => (
              <article
                key={treatment.id}
                className="group bg-white border border-[#E5DDD0] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-[#A8834B]/60"
              >
                <div>
                  {/* Clean Media Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment)}
                    aria-label={`View details for ${treatment.name}`}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#EFE9DF] relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A8834B]"
                  >
                    <SanctuaryImage
                      mediaKey={treatment.mediaKey}
                      alt={`${treatment.name} at Prana Spa Centre, Patna`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
                    />
                  </button>

                  {/* Card Copy */}
                  <div className="p-6">
                    {/* Unboxed Metadata Row with Typographic Separator */}
                    <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#5C554E] mb-2.5 tabular-nums">
                      <span>
                        {treatment.duration}{' '}
                        <span aria-hidden="true" className="mx-1 text-[#A8834B]">
                          ·
                        </span>{' '}
                        <strong className="font-semibold text-[#1F1B18]">
                          From {formatInr(treatment.price)}
                        </strong>
                      </span>

                      {treatment.badge && (
                        <span
                          className={`text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap ${
                            treatment.badge === 'Introductory Offer'
                              ? 'text-[#5B6B5A]'
                              : 'text-[#A8834B]'
                          }`}
                        >
                          {treatment.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[25px] font-medium text-[#1F1B18] leading-[1.18]">
                      <button
                        type="button"
                        onClick={() => onSelectTreatment(treatment)}
                        className="text-left hover:text-[#8E6C39] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        {treatment.name}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-[14px] text-[#5C554E] leading-[1.6]">
                      {treatment.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Dual Clear Actions */}
                <div className="px-6 pb-6 pt-3 border-t border-[#EFE9DF] flex items-center gap-2.5">
                  <a
                    href={buildWhatsAppBookingUrl({
                      serviceName: treatment.name,
                      duration: treatment.duration,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${treatment.name} on WhatsApp`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[#1C1917] hover:bg-[#A8834B] text-[#F8F5F0] text-[13px] font-medium transition-colors duration-200 whitespace-nowrap active:scale-[0.98]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                    Book on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment)}
                    aria-label={`Details for ${treatment.name}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[42px] px-4 py-2 rounded-full border border-[#E5DDD0] hover:border-[#1F1B18] text-[#1F1B18] text-[13px] font-medium transition-colors duration-200 whitespace-nowrap active:scale-[0.98] cursor-pointer"
                  >
                    Details
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Expandable Complete 26-Treatment Menu Directory */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAllCatalog((prev) => !prev)}
            aria-expanded={showAllCatalog}
            aria-controls="full-26-menu-directory"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full border border-[#1C1917] text-[#1F1B18] hover:bg-[#1C1917] hover:text-[#F8F5F0] text-[14px] font-medium transition-colors duration-200 active:scale-[0.98] cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
            <span>
              {showAllCatalog
                ? 'Hide Complete 26-Treatment Directory'
                : 'View All 26 Treatments'}
            </span>
            {showAllCatalog ? (
              <ChevronUp className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {showAllCatalog && (
            <motion.div
              id="full-26-menu-directory"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 bg-white border border-[#E5DDD0] rounded-2xl p-6 md:p-10"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5DDD0]">
                <div>
                  <h3 className="font-serif text-[28px] md:text-[32px] font-normal text-[#1F1B18]">
                    Complete 26-Treatment{' '}
                    <em className="italic text-[#8E6C39]">Directory</em>
                  </h3>
                  <p className="text-[13.5px] text-[#5C554E] mt-1">
                    Tap any ritual to view benefits and pressure guidance, or reserve instantly via
                    WhatsApp.
                  </p>
                </div>

                <div className="relative w-full md:w-72">
                  <Search
                    className="w-4 h-4 text-[#5C554E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.5}
                  />
                  <label htmlFor="catalog-search" className="sr-only">
                    Search all 26 treatments
                  </label>
                  <input
                    id="catalog-search"
                    type="search"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search rituals (e.g. facial, stone)..."
                    className="w-full pl-10 pr-4 py-2.5 text-[13.5px] bg-[#F8F5F0] border border-[#E5DDD0] rounded-full text-[#1F1B18] placeholder:text-[#5C554E]/70 focus:outline-none focus:border-[#A8834B]"
                  />
                </div>
              </div>

              {groupedFullCatalog.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-[#5C554E] text-[15px]">
                    No treatments matched “{catalogSearch}”. Try searching for massage, facial, or
                    foot care.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-10">
                  {groupedFullCatalog.map((group) => (
                    <div key={group.id}>
                      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#EFE9DF]">
                        <h4 className="font-serif text-[22px] md:text-[25px] text-[#1F1B18]">
                          {group.fullLabel}
                        </h4>
                        <span className="text-[12px] text-[#5C554E] tabular-nums">
                          {group.items.length} treatments
                        </span>
                      </div>

                      <div className="divide-y divide-[#EFE9DF]">
                        {group.items.map((item) => (
                          <div
                            key={item.id}
                            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                                <span className="text-[12px] text-[#A8834B] font-medium tabular-nums">
                                  {item.number}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onSelectTreatment(item)}
                                  className="font-serif text-[20px] font-medium text-[#1F1B18] hover:text-[#8E6C39] transition-colors text-left cursor-pointer"
                                >
                                  {item.name}
                                </button>
                                {item.badge && (
                                  <span
                                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                                      item.badge === 'Introductory Offer'
                                        ? 'text-[#5B6B5A]'
                                        : 'text-[#A8834B]'
                                    }`}
                                  >
                                    · {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-[13.5px] text-[#5C554E] mt-0.5 max-w-[620px]">
                                {item.shortDescription}
                              </p>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                              <span className="text-[13.5px] text-[#5C554E] tabular-nums whitespace-nowrap">
                                {item.duration} ·{' '}
                                <strong className="text-[#1F1B18] font-semibold">
                                  {formatInr(item.price)}
                                </strong>
                              </span>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onSelectTreatment(item)}
                                  className="px-3.5 py-1.5 rounded-full border border-[#E5DDD0] text-[12.5px] font-medium text-[#1F1B18] hover:border-[#1F1B18] transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  Details
                                </button>
                                <a
                                  href={buildWhatsAppBookingUrl({
                                    serviceName: item.name,
                                    duration: item.duration,
                                  })}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3.5 py-1.5 rounded-full bg-[#A8834B] hover:bg-[#8E6C39] text-white text-[12.5px] font-medium transition-colors whitespace-nowrap"
                                >
                                  Book
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
