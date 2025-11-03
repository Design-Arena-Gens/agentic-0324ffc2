import Link from "next/link";

const phrases = [
  {
    label: "محاوره‌ای",
    phrase: "سلام! حالت چطوره؟",
    transliteration: "Salâm! Hâlet chetore?",
    meaning: "سلام! حالت چطور است؟"
  },
  {
    label: "صمیمی",
    phrase: "سلام عزیزم، خوش اومدی!",
    transliteration: "Salâm azizam, khosh umadi!",
    meaning: "سلام عزیزم، خوش آمدی!"
  },
  {
    label: "رسمی",
    phrase: "سلام و عرض ادب خدمت شما",
    transliteration: "Salâm o arz-e adab khedmat-e shomâ",
    meaning: "سلام و عرض ادب خدمت شما"
  },
  {
    label: "نوشتاری",
    phrase: "سلام، امیدوارم حالتان خوب باشد",
    transliteration: "Salâm, omidvâram hâletân khub bâshad",
    meaning: "سلام، امیدوارم حالتان خوب باشد"
  }
];

const culturalNotes = [
  "سلام یکی از پرکاربردترین واژه‌های فارسی است که در هر موقعیتی قابل استفاده است.",
  "افزودن عباراتی مانند «حال شما چطوره؟» احترام و صمیمیت بیشتری ایجاد می‌کند.",
  "در گفت‌وگوهای غیررسمی، واژه‌هایی مانند «خوش اومدی» یا «خوبی؟» رایج هستند.",
  "در فرهنگ ایرانی، شروع گفت‌وگو بدون سلام بی‌ادبی محسوب می‌شود."
];

export default function Page() {
  return (
    <main>
      <header>
        <span className="hero-badge">واژه‌ای برای آغاز هر مکالمه</span>
        <h1>سلام</h1>
        <p className="lead">
          با «سلام» می‌توانید در هر جمعی حضور خود را با احترام اعلام کنید. این صفحه
          معنای فرهنگی، تلفظ و نمونه‌هایی از کاربرد سلام را در گفت‌وگوهای روزمره و
          رسمی نشان می‌دهد.
        </p>
        <div className="actions">
          <a className="btn-primary" href="#phrases">
            یادگیری عبارت‌ها
          </a>
          <Link className="btn-secondary" href="#culture">
            نکات فرهنگی
          </Link>
        </div>
      </header>

      <section id="phrases" className="section">
        <h2 className="section-title">چه طور سلام کنیم؟</h2>
        <div className="grid">
          {phrases.map((item) => (
            <article key={item.phrase} className="phrase-card" aria-label={item.phrase}>
              <span className="badge">{item.label}</span>
              <h3 className="phrase-title">{item.phrase}</h3>
              <p>{item.meaning}</p>
              <small>{item.transliteration}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="culture" className="section">
        <h2 className="section-title">نکات فرهنگی</h2>
        <div className="grid">
          {culturalNotes.map((note) => (
            <article key={note} className="phrase-card" aria-label={note}>
              <p>{note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">گوش بدهید</h2>
        <blockquote>
          <p>
            تکرار تلفظ «سلام» با صدایی گرم و صمیمی باعث می‌شود ارتباطی دلنشین با
            مخاطب برقرار کنید. چند بار با صدای بلند تلفظ کنید: «سَلام». طول کشیدن
            حرف «ا» نرمی بیشتری به واژه می‌دهد.
          </p>
        </blockquote>
      </section>

      <footer>
        <span>
          <strong>ترجمه:</strong> سلام = Peace, سلامتی، درود
        </span>
        <span>ساخته شده با عشق نسبت به زبان فارسی.</span>
      </footer>
    </main>
  );
}
