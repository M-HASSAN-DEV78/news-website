import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Breadcrumbs from '../components/common/Breadcrumbs';
import './static-page.css';

const COPY = {
  en: {
    title: 'Terms of Service',
    lead: 'By using NEWSROOM, you agree to the following terms. This is placeholder text for the frontend build and will be replaced with reviewed legal copy before launch.',
    sections: [
      { h: 'Use of content', p: 'Articles, images, and graphics on this site are owned by NEWSROOM or licensed for our use. You may share links to our stories freely; republishing full articles requires written permission.' },
      { h: 'Accounts', p: 'Where account features exist (such as newsletter subscriptions), you are responsible for keeping your contact details accurate and up to date.' },
      { h: 'Corrections', p: 'We aim to report accurately and promptly. If you believe a story contains an error, contact us and we will review and correct it as needed, with a visible correction note where appropriate.' },
      { h: 'Changes to these terms', p: 'We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the revised terms.' },
    ],
  },
  ur: {
    title: 'شرائط و ضوابط',
    lead: 'نیوز روم استعمال کرتے ہوئے آپ درج ذیل شرائط سے اتفاق کرتے ہیں۔ یہ فرنٹ اینڈ کی تیاری کے لیے عارضی متن ہے، لانچ سے قبل اسے مکمل قانونی جائزے کے بعد تبدیل کیا جائے گا۔',
    sections: [
      { h: 'مواد کا استعمال', p: 'اس ویب سائٹ پر موجود مضامین، تصاویر اور گرافکس نیوز روم کی ملکیت ہیں یا ہمارے استعمال کے لیے لائسنس یافتہ ہیں۔ آپ ہماری خبروں کے لنکس آزادانہ شیئر کر سکتے ہیں؛ مکمل مضامین دوبارہ شائع کرنے کے لیے تحریری اجازت درکار ہے۔' },
      { h: 'اکاؤنٹس', p: 'جہاں اکاؤنٹ سے متعلق سہولیات موجود ہوں (جیسے نیوز لیٹر سبسکرپشن)، وہاں آپ کی ذمہ داری ہے کہ اپنی رابطہ تفصیلات درست اور تازہ رکھیں۔' },
      { h: 'تصحیح', p: 'ہم درست اور بروقت رپورٹنگ کی کوشش کرتے ہیں۔ اگر آپ کو کسی خبر میں غلطی نظر آئے تو ہم سے رابطہ کریں، ہم جائزہ لے کر ضرورت کے مطابق تصحیح کریں گے۔' },
      { h: 'ان شرائط میں تبدیلی', p: 'ہم وقتاً فوقتاً ان شرائط کو تبدیل کر سکتے ہیں۔ تبدیلی کے بعد ویب سائٹ کا استعمال جاری رکھنا نظرثانی شدہ شرائط کی منظوری تصور ہوگا۔' },
    ],
  },
};

export default function TermsPage() {
  const { lang, t } = useLanguage();
  const c = COPY[lang];
  useDocumentMeta(c.title, c.lead);

  return (
    <div className="container static-page">
      <Breadcrumbs items={[{ label: t.terms }]} />
      <h1 className={lang === 'ur' ? 'headline-ur' : ''}>{c.title}</h1>
      <p className="static-page__lead">{c.lead}</p>
      <div className={`static-page__body ${lang === 'ur' ? 'lang-ur' : ''}`}>
        {c.sections.map((s) => (
          <div key={s.h}>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
