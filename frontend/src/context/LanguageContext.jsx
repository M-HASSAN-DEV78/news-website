import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const STORAGE_KEY = 'NEWSROOM.lang';

const STRINGS = {
  en: {
    dir: 'ltr',
    brand: 'NEWSROOM',
    brandTag: 'Independent. Verified. Yours.',
    searchPlaceholder: 'Search news, topics, people…',
    nav: {
      home: 'Home', pakistan: 'Pakistan', local: 'Local', international: 'International',
      politics: 'Politics', business: 'Business', sports: 'Sports', gaming: 'Gaming',
      technology: 'Technology', entertainment: 'Entertainment', health: 'Health',
      education: 'Education', religion: 'Religion', lifestyle: 'Lifestyle', auto: 'Auto',
      weather: 'Weather', trending: 'Trending', breaking: 'Breaking News',
    },
    breakingLabel: 'Breaking',
    trendingLabel: 'Trending Now',
    latestLabel: 'Latest',
    popularLabel: 'Most Read',
    featuredLabel: 'Top Story',
    relatedLabel: 'Related Coverage',
    moreFrom: 'More from',
    readMore: 'Read full story',
    seeAll: 'See all',
    minRead: 'min read',
    by: 'By',
    updated: 'Updated',
    published: 'Published',
    share: 'Share this story',
    tags: 'Tags',
    aboutAuthor: 'About the author',
    newsletterTitle: 'Get the day\'s biggest stories',
    newsletterSub: 'One email, every morning. No noise — just what matters.',
    newsletterCta: 'Subscribe',
    emailPlaceholder: 'you@example.com',
    followUs: 'Follow us',
    footerAbout: 'NEWSROOM is an independent digital NEWSROOM covering Pakistan and the world — fast, fact-checked, and free of noise.',
    footerCategories: 'Categories',
    footerCompany: 'Company',
    footerLegal: 'Legal',
    about: 'About Us', contact: 'Contact', careers: 'Careers', advertise: 'Advertise With Us',
    privacy: 'Privacy Policy', terms: 'Terms of Service', corrections: 'Corrections Policy',
    copyright: '© {year} NEWSROOM. All rights reserved.',
    searchTitle: 'Search',
    searchResultsFor: 'Results for',
    noResults: 'No stories found',
    noResultsSub: 'Try different keywords, or browse a category instead.',
    resultsCount: '{count} results',
    '404title': 'Page not found',
    '404body': 'The story you\'re looking for has moved, been unpublished, or never existed.',
    backHome: 'Back to homepage',
    articleNotFound: 'We couldn\'t find that story',
    categoryNotFound: 'This category doesn\'t exist yet',
    loading: 'Loading…',
    loadMore: 'Load more',
    breadcrumbHome: 'Home',
    viewsLabel: 'views',
  },
  ur: {
    dir: 'rtl',
    brand: 'نیوز روم',
    brandTag: 'آزاد۔ مصدقہ۔ آپ کے لیے۔',
    searchPlaceholder: 'خبریں، موضوعات، شخصیات تلاش کریں…',
    nav: {
      home: 'ہوم', pakistan: 'پاکستان', local: 'مقامی خبریں', international: 'بین الاقوامی',
      politics: 'سیاست', business: 'کاروبار', sports: 'کھیل', gaming: 'گیمنگ',
      technology: 'ٹیکنالوجی', entertainment: 'تفریح', health: 'صحت',
      education: 'تعلیم', religion: 'مذہب', lifestyle: 'طرز زندگی', auto: 'آٹو',
      weather: 'موسم', trending: 'رجحان', breaking: 'بریکنگ نیوز',
    },
    breakingLabel: 'بریکنگ',
    trendingLabel: 'رجحان ساز خبریں',
    latestLabel: 'تازہ ترین',
    popularLabel: 'زیادہ پڑھی گئیں',
    featuredLabel: 'اہم خبر',
    relatedLabel: 'متعلقہ خبریں',
    moreFrom: 'مزید',
    readMore: 'مکمل خبر پڑھیں',
    seeAll: 'سب دیکھیں',
    minRead: 'منٹ کا مطالعہ',
    by: 'تحریر',
    updated: 'تازہ کاری',
    published: 'اشاعت',
    share: 'اس خبر کو شیئر کریں',
    tags: 'ٹیگز',
    aboutAuthor: 'مصنف کے بارے میں',
    newsletterTitle: 'دن کی بڑی خبریں حاصل کریں',
    newsletterSub: 'روزانہ صبح ایک ای میل — صرف ضروری خبریں۔',
    newsletterCta: 'سبسکرائب کریں',
    emailPlaceholder: 'you@example.com',
    followUs: 'ہمیں فالو کریں',
    footerAbout: 'نیوز روم پاکستان اور دنیا بھر کی خبریں تیز، مصدقہ اور غیر جانبدار انداز میں پیش کرنے والا آزاد ڈیجیٹل ادارہ ہے۔',
    footerCategories: 'زمرہ جات',
    footerCompany: 'ادارہ',
    footerLegal: 'قانونی',
    about: 'ہمارے بارے میں', contact: 'رابطہ کریں', careers: 'ملازمتیں', advertise: 'ہمارے ساتھ اشتہار دیں',
    privacy: 'پرائیویسی پالیسی', terms: 'شرائط و ضوابط', corrections: 'تصحیح کی پالیسی',
    copyright: '© {year} نیوز روم۔ جملہ حقوق محفوظ ہیں۔',
    searchTitle: 'تلاش',
    searchResultsFor: 'نتائج برائے',
    noResults: 'کوئی خبر نہیں ملی',
    noResultsSub: 'مختلف الفاظ آزمائیں یا کسی زمرے میں خبریں دیکھیں۔',
    resultsCount: '{count} نتائج',
    '404title': 'صفحہ نہیں ملا',
    '404body': 'جس خبر کی تلاش ہے وہ منتقل ہو چکی، ہٹا دی گئی، یا کبھی موجود نہیں تھی۔',
    backHome: 'ہوم پیج پر واپس جائیں',
    articleNotFound: 'یہ خبر نہیں مل سکی',
    categoryNotFound: 'یہ زمرہ ابھی موجود نہیں',
    loading: 'لوڈ ہو رہا ہے…',
    loadMore: 'مزید دکھائیں',
    breadcrumbHome: 'ہوم',
    viewsLabel: 'ملاحظات',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem(STORAGE_KEY) || 'en';
  });

  useEffect(() => {
    const dir = STRINGS[lang].dir;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  const value = useMemo(() => ({
    lang,
    dir: STRINGS[lang].dir,
    isRtl: STRINGS[lang].dir === 'rtl',
    t: STRINGS[lang],
    setLang,
    toggleLang,
  }), [lang, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
