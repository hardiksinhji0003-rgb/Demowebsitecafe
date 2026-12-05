import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { m } from 'motion/react';
import {
  FileImage,
  MessageCircle,
  Phone,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menuData';
import { VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

const STORAGE_KEY = 'shivaya_verified_menu_items_v1';

export const FoodMenuSection = memo(function FoodMenuSection() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategoryId>('All');
  const [items, setItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed as MenuItem[];
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_MENU_ITEMS;
  });

  const [editorOpen, setEditorOpen] = useState(false);
  const [uploadedSheets, setUploadedSheets] = useState<string[]>([]);
  const [draftName, setDraftName] = useState('');
  const [draftCategory, setDraftCategory] = useState<MenuCategoryId>('Tea & Snacks');
  const [draftPrice, setDraftPrice] = useState('');
  const [draftVariantNote, setDraftVariantNote] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    if (!editorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditorOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editorOpen]);

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'All') return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  const handleSheetUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const urls = Array.from(files).map((file) => URL.createObjectURL(file));
    setUploadedSheets((prev) => [...prev, ...urls]);
  };

  const handleAddItem = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    const cleanName = draftName.trim();
    const cleanPrice = draftPrice.trim();
    if (!cleanName) {
      setFormError(t.menu.errEmptyName);
      return;
    }
    if (!cleanPrice && !draftVariantNote.trim()) {
      setFormError(t.menu.errEmptyPrice);
      return;
    }

    const variants = draftVariantNote.trim()
      ? draftVariantNote
          .split(',')
          .map((pair) => pair.trim())
          .filter(Boolean)
          .map((pair) => {
            const [label, ...rest] = pair.split(':');
            return {
              label: (label || 'Standard').trim(),
              price: rest.join(':').trim() || cleanPrice,
            };
          })
      : undefined;

    const newItem: MenuItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      category: draftCategory,
      price: variants ? undefined : cleanPrice,
      variants,
      description: draftDescription.trim() || undefined,
    };

    setItems((prev) => [...prev, newItem]);
    setDraftName('');
    setDraftPrice('');
    setDraftVariantNote('');
    setDraftDescription('');
  };

  const handleDeleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <section id="menu" className="py-16 sm:py-20 lg:py-28 bg-[#09090B] overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Menu Section Header */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              {t.menu.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              {t.menu.heading}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-[#FACC15]/50 text-[#FACC15] rounded-md hover:bg-[#FACC15] hover:text-[#09090B] transition-colors sm:whitespace-nowrap text-center min-h-[44px] cursor-pointer"
            >
              <FileImage className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.menu.syncBtn} ({items.length})
              </span>
            </button>

            <a
              href={`${VENUE_INFO.whatsappHref}?text=${encodeURIComponent(
                t.menu.whatsappMenuInquiry
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#14151A] border border-white/15 text-[#FAFAFA] rounded-md hover:border-[#FACC15] transition-colors sm:whitespace-nowrap text-center min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
              <span>{t.menu.requestLiveMenu}</span>
            </a>
          </div>
        </m.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.menu.kicker}
          className="flex items-center gap-2 max-w-full overflow-x-auto overscroll-x-contain pb-3 mb-10 border-b border-white/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#FACC15] text-[#09090B]'
                : 'bg-[#14151A] text-zinc-300 hover:text-[#FAFAFA] border border-white/10'
            }`}
          >
            {t.menu.allCategories}
          </button>

          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            const catTranslation = t.menu.categories[category.id];
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  active
                    ? 'bg-[#FACC15] text-[#09090B]'
                    : 'bg-[#14151A] text-zinc-300 hover:text-[#FAFAFA] border border-white/10'
                }`}
              >
                {catTranslation.label}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const categoryItems = items.filter((item) => item.category === category.id);
            const catTranslation = t.menu.categories[category.id];

            return (
              <m.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min((idx % 3) * 0.07, 0.14),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <div className="h-full flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#14151A] card-luxury-lift">
                  {/* Visual Category Header */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <MediaFrame
                      src={category.image}
                      alt={`${catTranslation.label} category visual showcase`}
                      className="w-full h-full"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                    />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/45 to-transparent" />
                  <div className="absolute bottom-3 sm:bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex items-baseline justify-between gap-2 sm:gap-3">
                    <h3 className="font-display text-xl sm:text-3xl font-bold text-[#FAFAFA] leading-tight">
                      {category.index}. {catTranslation.label}
                    </h3>
                    <span className="font-mono-tabular text-[11px] sm:text-xs text-[#FACC15] shrink-0">
                      {categoryItems.length > 0
                        ? `${categoryItems.length} ${t.menu.itemsUnit}`
                        : t.menu.menuSheetLabel}
                    </span>
                  </div>
                </div>

                {/* Category Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {catTranslation.summary}
                    </p>

                    {categoryItems.length > 0 ? (
                      <ul className="mt-5 divide-y divide-white/10">
                        {categoryItems.map((item) => (
                          <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="text-sm font-semibold text-[#FAFAFA]">
                                  {item.name}
                                </div>
                                {item.description && (
                                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                                    {item.description}
                                  </p>
                                )}
                              </div>

                              {item.price && (
                                <span className="font-mono-tabular text-sm font-semibold text-[#FACC15] whitespace-nowrap shrink-0">
                                  {item.price}
                                </span>
                              )}
                            </div>

                            {item.variants && item.variants.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-300">
                                {item.variants.map((variant, idx) => (
                                  <span key={`${item.id}-${idx}`} className="font-mono-tabular">
                                    {variant.label}:{' '}
                                    <strong className="text-[#FACC15]">{variant.price}</strong>
                                  </span>
                                ))}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-5 p-4 rounded-lg border border-white/10 bg-[#09090B]/70">
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {t.menu.pendingPrefix ? `${t.menu.pendingPrefix} ` : ''}
                          <span className="text-[#FACC15] font-medium">
                            {catTranslation.label}
                          </span>{' '}
                          {t.menu.pendingSuffix}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftCategory(category.id);
                        setEditorOpen(true);
                      }}
                      className="text-[#FACC15] font-semibold hover:underline cursor-pointer"
                    >
                      {t.menu.addFromSheet}
                    </button>
                    <a
                      href={VENUE_INFO.phoneHref}
                      className="text-zinc-400 hover:text-[#FAFAFA] transition-colors inline-flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.menu.askCounter}</span>
                    </a>
                  </div>
                </div>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>

      {/* Menu Sheet Sync & Live Editor Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-sync-title"
        >
          <div className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-xl border border-white/15 bg-[#14151A] p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h3
                  id="menu-sync-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#FAFAFA]"
                >
                  {t.menu.modalTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {t.menu.modalSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label={t.nav.closeMenuAria}
                className="p-2 rounded-md border border-white/15 text-zinc-300 hover:text-[#FAFAFA] hover:border-[#FACC15] min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: Original Menu Sheet Image Reference */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FACC15] mb-3">
                  {t.menu.uploadStep}
                </label>
                <label className="flex flex-col items-center justify-center px-4 py-6 rounded-lg border border-dashed border-white/25 bg-[#09090B]/70 hover:border-[#FACC15] transition-colors cursor-pointer text-center">
                  <FileImage className="w-6 h-6 text-[#FACC15] mb-2" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#FAFAFA]">
                    {t.menu.uploadLabel}
                  </span>
                  <span className="mt-1 text-xs text-zinc-500">
                    {t.menu.uploadNote}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleSheetUpload}
                    className="sr-only"
                  />
                </label>

                {uploadedSheets.length > 0 && (
                  <div className="mt-4 space-y-3 max-h-72 overflow-y-auto pr-1">
                    {uploadedSheets.map((src, idx) => (
                      <img
                        key={src}
                        src={src}
                        alt={`Uploaded original menu sheet ${idx + 1}`}
                        className="w-full rounded-lg border border-white/10 object-contain bg-black"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Verified Item Entry Form */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FACC15] mb-3">
                  {t.menu.addStep}
                </p>
                <form onSubmit={handleAddItem} className="space-y-4">
                  <div>
                    <label
                      htmlFor="menu-cat"
                      className="block text-xs text-zinc-300 mb-1.5"
                    >
                      {t.menu.fieldCategory}
                    </label>
                    <select
                      id="menu-cat"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value as MenuCategoryId)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA]"
                    >
                      {MENU_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {t.menu.categories[c.id].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="menu-name"
                      className="block text-xs text-zinc-300 mb-1.5"
                    >
                      {t.menu.fieldName}
                    </label>
                    <input
                      id="menu-name"
                      type="text"
                      placeholder={t.menu.fieldNamePlaceholder}
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="menu-price"
                        className="block text-xs text-zinc-300 mb-1.5"
                      >
                        {t.menu.fieldPrice}
                      </label>
                      <input
                        id="menu-price"
                        type="text"
                        placeholder={t.menu.fieldPricePlaceholder}
                        value={draftPrice}
                        onChange={(e) => setDraftPrice(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] font-mono-tabular"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="menu-variants"
                        className="block text-xs text-zinc-300 mb-1.5"
                      >
                        {t.menu.fieldVariants}
                      </label>
                      <input
                        id="menu-variants"
                        type="text"
                        placeholder={t.menu.fieldVariantsPlaceholder}
                        value={draftVariantNote}
                        onChange={(e) => setDraftVariantNote(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="menu-desc"
                      className="block text-xs text-zinc-300 mb-1.5"
                    >
                      {t.menu.fieldDesc}
                    </label>
                    <input
                      id="menu-desc"
                      type="text"
                      placeholder={t.menu.fieldDescPlaceholder}
                      value={draftDescription}
                      onChange={(e) => setDraftDescription(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA]"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-red-300" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.menu.addItemBtn}</span>
                  </button>
                </form>

                {items.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-zinc-300">
                        {t.menu.loadedItems} ({items.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setItems([])}
                        className="text-xs text-red-300 hover:underline cursor-pointer"
                      >
                        {t.menu.clearAll}
                      </button>
                    </div>
                    <ul className="space-y-2 max-h-40 overflow-y-auto pr-1 text-xs">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#09090B] border border-white/10"
                        >
                          <span className="truncate text-[#FAFAFA]">
                            [{t.menu.categories[item.category].label}] {item.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-zinc-400 hover:text-red-300 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
