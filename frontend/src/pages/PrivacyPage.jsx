import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Breadcrumbs from '../components/common/Breadcrumbs';
import './static-page.css';

const COPY = {
  en: {
    title: 'Privacy Policy',
    lead: 'This page explains what information NEWSROOM collects and how it is used. It will be expanded with full legal detail during the production phase.',
    sections: [
      { h: 'Information we collect', p: 'When you subscribe to our newsletter or contact us, we collect the details you provide — such as your name and email address — solely to respond to you or deliver the content you asked for.' },
      { h: 'Cookies and analytics', p: 'We use basic analytics to understand which stories are read and how the site performs, so we can keep it fast and relevant. This data is aggregated and not used to build individual profiles for advertising.' },
      { h: 'How we protect your data', p: 'We limit access to personal data to the staff who need it to do their jobs, and we do not sell reader data to third parties.' },
      { h: 'Your choices', p: 'You can unsubscribe from any newsletter at any time, and you can contact us to ask what information we hold about you.' },
    ],
  },
  ur: {
    title: 'پرائیویسی پالیسی',
    lead: 'یہ صفحہ بتاتا ہے کہ نیوز روم کون سی معلومات اکٹھی کرتا ہے اور انہیں کیسے استعمال کیا جاتا ہے۔ پیداواری مرحلے میں اسے مکمل قانونی تفصیل کے ساتھ توسیع دی جائے گی۔',
    sections: [
      { h: 'ہم کون سی معلومات اکٹھی کرتے ہیں', p: 'جب آپ ہمارے نیوز لیٹر کے لیے سبسکرائب کرتے ہیں یا رابطہ کرتے ہیں تو ہم صرف وہی تفصیلات — جیسے نام اور ای میل — اکٹھی کرتے ہیں جو آپ کو جواب دینے یا مطلوبہ مواد فراہم کرنے کے لیے ضروری ہوں۔' },
      { h: 'کوکیز اور تجزیات', p: 'ہم بنیادی تجزیاتی ٹولز استعمال کرتے ہیں تاکہ سمجھ سکیں کون سی خبریں پڑھی جا رہی ہیں۔ یہ ڈیٹا مجموعی ہوتا ہے اور اشتہارات کے لیے انفرادی پروفائل بنانے کے لیے استعمال نہیں ہوتا۔' },
      { h: 'ہم آپ کا ڈیٹا کیسے محفوظ رکھتے ہیں', p: 'ذاتی ڈیٹا تک رسائی صرف ان عملے تک محدود ہے جنہیں اپنے کام کے لیے اس کی ضرورت ہو، اور ہم قارئین کا ڈیٹا کسی تیسرے فریق کو فروخت نہیں کرتے۔' },
      { h: 'آپ کے اختیارات', p: 'آپ کسی بھی وقت نیوز لیٹر سے سبسکرپشن ختم کر سکتے ہیں، اور یہ جاننے کے لیے رابطہ کر سکتے ہیں کہ ہمارے پاس آپ کی کون سی معلومات موجود ہیں۔' },
    ],
  },
};

export default function PrivacyPage() {
  const { lang, t } = useLanguage();
  const c = COPY[lang];
  useDocumentMeta(c.title, c.lead);

  return (
    <div className="container static-page">
      <Breadcrumbs items={[{ label: t.privacy }]} />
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
