import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes, useParams } from "react-router-dom";
import "./style.css";

const characters = [
  { id: "character-one", name: "شخصیت اول", land: "کادوسی", note: "این بخش برای معرفی کوتاه شخصیت در نظر گرفته شده است.", symbol: "ک" },
  { id: "character-two", name: "شخصیت دوم", land: "کاسپی", note: "اینجا می‌توان پیشینه و ویژگی‌های شخصیتی را اضافه کرد.", symbol: "ک" },
  { id: "character-three", name: "شخصیت سوم", land: "هنوز مشخص نیست", note: "شخصیت‌های دیگر را هر زمان که آماده شدند، می‌توان اضافه کرد.", symbol: "✦" }
];

const navItems = [
  ["/", "خانه"],
  ["/novel", "رمان"],
  ["/characters", "شخصیت‌ها"],
  ["/atlas", "اطلس"],
  ["/gallery", "گالری"],
  ["/more", "بیشتر"]
];

function Header() {
  return <header className="topbar">
    <Link className="brand" to="/"><span className="brand-mark">✦</span><span>اطلس دو سرزمین<small>پیش‌نمایش جهان داستان</small></span></Link>
    <nav>{navItems.map(([path, label]) => <NavLink key={path} to={path} end={path === "/"} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}</nav>
    <span className="top-note">نسخه‌ی آزمایشی</span>
  </header>;
}

function Footer() {
  return <footer><span>یک جهان داستانی، در حال ساخته‌شدن</span><span>طراحی مفهومی · نسخه‌ی اولیه</span></footer>;
}

function Shell({ children }) {
  return <><Header/><main className="page-wrap">{children}</main><Footer/></>;
}

function Home() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">روایتی از دو سرزمین</p>
        <h1>جایی میان تاریخ<br/><em>و افسانه</em></h1>
        <p className="hero-desc">به جهان داستان قدم بگذار؛ شخصیت‌ها را بشناس، سرزمین‌ها را کشف کن و ردّ روایت را دنبال کن.</p>
        <div className="hero-actions"><Link className="primary-btn" to="/characters">کاوش شخصیت‌ها <span>←</span></Link><Link className="text-btn" to="/atlas">دیدن اطلس</Link></div>
      </div>
      <div className="hero-art" aria-label="تصویر تزئینی منظره‌ای باستانی">
        <div className="sun"></div><div className="mountain back"></div><div className="mountain front"></div>
        <div className="art-caption"><span>دو سرزمین</span><b>یک روایت</b></div>
      </div>
      <div className="hero-index">01 <span>—</span> 06</div>
    </section>
    <section className="intro-row">
      <div><p className="eyebrow">درباره‌ی این جهان</p><h2>هر سرزمین،<br/>داستانی برای گفتن دارد.</h2></div>
      <p>این وب‌سایت قرار است خانه‌ی دیجیتال رمان باشد؛ جایی برای گردآوری شخصیت‌ها، مکان‌ها، تصاویر و جزئیاتی که با پیشرفت داستان کامل‌تر می‌شوند. فعلاً متن‌ها نمونه‌اند و می‌توانیم بعداً اطلاعات واقعی رمان را جایگزین کنیم.</p>
    </section>
    <section className="feature-grid">
      <Feature n="01" title="شخصیت‌ها" desc="آشنایی با چهره‌ها، پیشینه و پیوندهای میان آن‌ها" to="/characters"/>
      <Feature n="02" title="اطلس دو سرزمین" desc="نگاهی به کاسپی‌ها و کادوسی‌ها و جغرافیای داستان" to="/atlas"/>
      <Feature n="03" title="گالری صحنه‌ها" desc="تصاویر ساخته‌شده برای لحظه‌های مهم روایت" to="/gallery"/>
    </section>
  </div>;
}

function Feature({n,title,desc,to}) {
  return <Link to={to} className="feature-card"><span className="feature-number">{n}</span><span className="feature-arrow">↗</span><h3>{title}</h3><p>{desc}</p></Link>;
}

function PageIntro({eyebrow,title,desc}) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{desc}</p></div>;
}

function Characters() {
  return <><PageIntro eyebrow="آدم‌های این روایت" title="شخصیت‌ها" desc="هر شخصیت صفحه‌ی خودش را دارد. روی هر کارت بزن تا وارد پرونده‌ی او شوی."/>
    <div className="character-grid">{characters.map((c,i)=><Link to={`/characters/${c.id}`} className="character-card" key={c.id}>
      <div className={`portrait portrait-${i+1}`}><span>{c.symbol}</span><small>PORTRAIT / {String(i+1).padStart(2,"0")}</small></div>
      <div className="character-meta"><span>{c.land}</span><span>۰{i+1}</span></div><h2>{c.name}</h2><p>{c.note}</p><b className="card-link">مشاهده‌ی پرونده ←</b>
    </Link>)}</div>
  </>;
}

function CharacterDetail() {
  const { id } = useParams();
  const c = characters.find(x=>x.id===id);
  if (!c) return <NotFound/>;
  return <><Link to="/characters" className="back-link">← بازگشت به فهرست شخصیت‌ها</Link>
    <section className="detail-layout"><div className="detail-portrait"><span>{c.symbol}</span><small>PORTRAIT</small></div>
    <div className="detail-copy"><p className="eyebrow">پرونده‌ی شخصیت</p><h1>{c.name}</h1><p className="detail-land">{c.land}</p><p>{c.note}</p>
      <div className="detail-box"><span>اطلاعاتی که بعداً اضافه می‌شوند</span><ul><li>معرفی و پیشینه</li><li>ویژگی‌های شخصیتی</li><li>روابط با دیگر شخصیت‌ها</li><li>حضور در فصل‌ها و اتفاقات داستان</li></ul></div>
      <p className="muted">می‌توانیم اطلاعات حساس به اسپویل را در بخش جداگانه‌ای قرار دهیم.</p>
    </div></section>
  </>;
}

function Atlas() {
  return <><PageIntro eyebrow="جغرافیای روایت" title="اطلس دو سرزمین" desc="دو سوی جهان داستان؛ صفحه‌ای برای معرفی سرزمین‌ها، جایگاه‌ها و نقشه‌ی آن‌ها."/>
    <div className="lands">
      <article className="land-card land-caspian"><div className="land-symbol">◈</div><p className="eyebrow">سرزمین نخست</p><h2>کاسپی‌ها</h2><p>این بخش برای معرفی سرزمین کاسپی‌ها، ویژگی‌ها و مکان‌های مهم آن آماده شده است.</p><span>اطلاعات در حال تکمیل</span></article>
      <article className="land-card land-cadusian"><div className="land-symbol">◇</div><p className="eyebrow">سرزمین دوم</p><h2>کادوسی‌ها</h2><p>اینجا می‌توانیم درباره‌ی سرزمین کادوسی‌ها و جزئیات تثبیت‌شده‌ی جهان داستان بنویسیم.</p><span>اطلاعات در حال تکمیل</span></article>
    </div>
    <div className="map-placeholder"><span>✧</span><b>جایگاه نقشه‌ی جهان داستان</b><small>وقتی جزئیات جغرافیا مشخص شد، نقشه‌ی اختصاصی را اینجا قرار می‌دهیم.</small></div>
  </>;
}

function Gallery() {
  return <><PageIntro eyebrow="تصویرهای روایت" title="گالری صحنه‌ها" desc="تصاویر انتخاب‌شده برای صحنه‌ها و حال‌وهوای رمان در این بخش جمع می‌شوند."/>
    <div className="gallery-grid"><div className="gallery-tile tile-one"><span>01</span><b>صحنه‌ی نخست</b></div><div className="gallery-tile tile-two"><span>02</span><b>یک لحظه از روایت</b></div><div className="gallery-tile tile-three"><span>03</span><b>تصویر سوم</b></div></div>
    <p className="muted">این قاب‌ها فعلاً طرح گرافیکی‌اند؛ بعداً با تصاویر واقعی‌ای که برای رمان انتخاب شده‌اند جایگزین می‌شوند.</p>
  </>;
}

function Novel() {
  return <><PageIntro eyebrow="متن اصلی" title="رمان" desc="فضای مطالعه‌ی رمان؛ فصل‌ها در یک فهرست قرار می‌گیرند و متن در کنار آن نمایش داده می‌شود."/>
    <div className="reading-layout"><aside className="chapter-list"><b>فهرست فصل‌ها</b><span className="chapter active">پیش‌درآمد <small>نمونه</small></span><span className="chapter disabled">فصل اول <small>بعداً</small></span><span className="chapter disabled">فصل دوم <small>بعداً</small></span></aside>
      <article className="reading-paper"><p className="eyebrow">پیش‌درآمد · متن نمونه</p><h2>آغاز یک روایت</h2><p>این قسمت جای متن رمان است. وقتی ساختار سایت نهایی شد، می‌توانیم فصل‌ها را بدون تغییر دادن منوی اصلی، یکی‌یکی به این بخش اضافه کنیم.</p><p>همچنین می‌توانیم اندازه‌ی نوشته، فاصله‌ی خطوط و حالت مطالعه را طوری تنظیم کنیم که خواندن متن طولانی راحت باشد.</p></article></div>
  </>;
}

function More() {
  return <><PageIntro eyebrow="بخش‌های تکمیلی" title="بیشتر" desc="بخش‌هایی که می‌توانند با کامل‌تر شدن جهان داستان به سایت اضافه شوند."/>
    <div className="more-list"><Feature n="04" title="موسیقی داستان" desc="قطعه‌ی انتخاب‌شده برای رمان و توضیح ارتباطش با روایت" to="/more"/><div className="more-static"><span>05</span><h3>موزه‌ی اشیا</h3><p>اشیای مهمی که در داستان حضور دارند؛ این بخش را هر وقت جزئیات کافی داشتیم کامل می‌کنیم.</p></div><div className="more-static"><span>06</span><h3>پیوند شخصیت‌ها</h3><p>نقشه‌ای از رابطه‌ها و ارتباط میان شخصیت‌ها.</p></div></div>
  </>;
}

function NotFound() {
  return <div className="not-found"><h1>این صفحه پیدا نشد</h1><Link to="/">بازگشت به خانه</Link></div>;
}

function App() {
  return <BrowserRouter><Shell><Routes>
    <Route path="/" element={<Home/>}/><Route path="/novel" element={<Novel/>}/>
    <Route path="/characters" element={<Characters/>}/><Route path="/characters/:id" element={<CharacterDetail/>}/>
    <Route path="/atlas" element={<Atlas/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/more" element={<More/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></Shell></BrowserRouter>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);