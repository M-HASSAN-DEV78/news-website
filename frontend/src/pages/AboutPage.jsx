import { useLanguage } from '../context/LanguageContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Breadcrumbs from '../components/common/Breadcrumbs';
import './static-page.css';

const COPY = {
  en: {
    title: 'About NEWSROOM',
    lead: 'NEWSROOM is an independent digital NEWSROOM built for a straightforward mission: report what happened, explain why it matters, and do both quickly.',
    body: [
      'We cover Pakistan and the world across politics, business, sports, technology, and the stories that shape daily life — from parliament floors to cricket grounds to neighbourhood markets.',
      'Every story on this site is written and edited by our own desk. We separate news from opinion clearly, correct errors openly, and credit our sources.',
      'NEWSROOM publishes in both English and Urdu, because the news belongs to everyone who wants it, in the language they read best.',
    ],
  },
  ur: {
    title: 'نیوز روم کے بارے میں',
    lead: 'نیوز روم ایک آزاد ڈیجیٹل ادارہ ہے جس کا مقصد سیدھا سادا ہے: جو ہوا وہ بتانا، اس کی اہمیت واضح کرنا، اور یہ دونوں کام تیزی سے کرنا۔',
    body: [
      'ہم پاکستان اور دنیا بھر کی خبریں — سیاست، کاروبار، کھیل، ٹیکنالوجی اور روزمرہ زندگی سے جڑی کہانیاں — پارلیمنٹ سے لے کر کرکٹ گراؤنڈز اور محلے کی منڈیوں تک کور کرتے ہیں۔',
      'اس ویب سائٹ کی ہر خبر ہمارے اپنے ڈیسک کی جانب سے لکھی اور ایڈٹ کی جاتی ہے۔ ہم خبر اور رائے میں واضح فرق رکھتے ہیں، غلطیوں کو کھلے دل سے درست کرتے ہیں، اور اپنے ذرائع کا حوالہ دیتے ہیں۔',
      'نیوز روم انگریزی اور اردو دونوں زبانوں میں شائع ہوتا ہے، کیونکہ خبر ہر اس شخص کا حق ہے جو اسے اپنی بہترین سمجھی جانے والی زبان میں پڑھنا چاہتا ہے۔',
    ],
  },
};

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const c = COPY[lang];
  useDocumentMeta(c.title, c.lead);

  return (
    <div className="container static-page">
      <Breadcrumbs items={[{ label: t.about }]} />
      <h1 className={lang === 'ur' ? 'headline-ur' : ''}>{c.title}</h1>
      <p className="static-page__lead">{c.lead}</p>
      <div className={`static-page__body ${lang === 'ur' ? 'lang-ur' : ''}`}>
        {c.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </div>
  );
}
