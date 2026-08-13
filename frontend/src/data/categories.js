// Central category registry. The future backend will expose GET /api/categories
// with this same shape, so components should only ever read from here.
export const CATEGORIES = [
  { slug: 'pakistan', en: 'Pakistan', ur: 'پاکستان', color: 'var(--teal)' },
  { slug: 'local', en: 'Local News', ur: 'مقامی خبریں', color: 'var(--teal)' },
  { slug: 'international', en: 'International', ur: 'بین الاقوامی', color: 'var(--teal)' },
  { slug: 'politics', en: 'Politics', ur: 'سیاست', color: 'var(--wire-red)' },
  { slug: 'business', en: 'Business', ur: 'کاروبار', color: 'var(--gold)' },
  { slug: 'sports', en: 'Sports', ur: 'کھیل', color: 'var(--teal)' },
  { slug: 'gaming', en: 'Gaming', ur: 'گیمنگ', color: 'var(--teal)' },
  { slug: 'technology', en: 'Technology', ur: 'ٹیکنالوجی', color: 'var(--teal)' },
  { slug: 'entertainment', en: 'Entertainment', ur: 'تفریح', color: 'var(--gold)' },
  { slug: 'health', en: 'Health', ur: 'صحت', color: 'var(--teal)' },
  { slug: 'education', en: 'Education', ur: 'تعلیم', color: 'var(--teal)' },
  { slug: 'religion', en: 'Religion', ur: 'مذہب', color: 'var(--teal)' },
  { slug: 'lifestyle', en: 'Lifestyle', ur: 'طرز زندگی', color: 'var(--gold)' },
  { slug: 'auto', en: 'Auto', ur: 'آٹو', color: 'var(--teal)' },
  { slug: 'weather', en: 'Weather', ur: 'موسم', color: 'var(--teal)' },
];

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function categoryLabel(slug, lang) {
  const cat = getCategory(slug);
  if (!cat) return slug;
  return lang === 'ur' ? cat.ur : cat.en;
}
