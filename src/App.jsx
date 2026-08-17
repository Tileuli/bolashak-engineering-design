import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Cloud,
  Headphones,
  LockKeyhole,
  Menu,
  Network,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Информационная безопасность", text: "Защищаем инфраструктуру, данные и бизнес-процессы от современных цифровых угроз." },
  { icon: Network, title: "IT-инфраструктура", text: "Проектируем серверные, сети и СКС — от концепции до запуска и сопровождения." },
  { icon: Cloud, title: "Серверные решения", text: "Надёжные решения для хранения, виртуализации, резервирования и масштабирования." },
  { icon: Headphones, title: "Контакт-центры", text: "Создаём удобные коммуникационные платформы для клиентов и сотрудников." },
  { icon: LockKeyhole, title: "Защищённые сети", text: "Организуем безопасный удалённый доступ, VPN и корпоративные сети." },
  { icon: Zap, title: "BE-SMART", text: "Интеграционные решения, которые объединяют сервисы и упрощают управление." },
];

const benefits = [
  { icon: Award, title: "Экспертиза", text: "Команда с практическим опытом реализации IT-проектов различного масштаба." },
  { icon: Clock3, title: "Соблюдаем сроки", text: "Планируем этапы проекта заранее и держим клиента в курсе каждого шага." },
  { icon: ShieldCheck, title: "Надёжность", text: "Подбираем технологии с учётом безопасности, стабильности и дальнейшего роста." },
  { icon: Headphones, title: "Поддержка 24/7", text: "Остаёмся рядом после внедрения и помогаем бизнесу работать без простоев." },
];

const steps = [
  ["01", "Знакомимся", "Погружаемся в задачи бизнеса и определяем, что действительно нужно клиенту."],
  ["02", "Проектируем", "Формируем архитектуру, план работ, сроки и понятное коммерческое предложение."],
  ["03", "Внедряем", "Настраиваем решение, интегрируем его с существующей инфраструктурой и тестируем."],
  ["04", "Поддерживаем", "Передаём проект команде клиента и обеспечиваем дальнейшее сопровождение."],
];

const partners = [
  ["/assets/hp.png", "HP"],
  ["/assets/ibm.png", "IBM"],
  ["/assets/cisco.png", "Cisco"],
  ["/assets/huawei.png", "Huawei"],
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <span>Астана · ул. Иманова 19 · БЦ «Алма-Ата»</span>
        <div className="topbar-right">
          <a href="tel:+77172642767">+7 (7172) 64-27-67</a>
          <a href="mailto:info@bolashak-engineering.kz">info@bolashak-engineering.kz</a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <TopBar />
      <div className="nav-row">
        <div className="container nav-content">
          <a className="brand" href="#home" onClick={() => setMobile(false)}>
            <img src="/assets/logo.png" alt="Bolashak Engineering" />
          </a>
          <nav className="desktop-nav">
            <a className="nav-active" href="#home">Главная</a>
            <div className="nav-dropdown" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
              <button onClick={() => setOpen(!open)}>Услуги <ChevronDown size={13} /></button>
              {open && <ServiceMenu />}
            </div>
            <a href="#solutions">Решения</a>
            <a href="#about">О компании</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <a href="#contacts" className="nav-cta">Обсудить проект <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-btn" onClick={() => setMobile(!mobile)} aria-label="Меню">
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {mobile && (
        <div className="mobile-panel">
          <a href="#home" onClick={() => setMobile(false)}>Главная</a>
          <a href="#solutions" onClick={() => setMobile(false)}>Услуги и решения</a>
          <a href="#about" onClick={() => setMobile(false)}>О компании</a>
          <a href="#contacts" onClick={() => setMobile(false)}>Контакты</a>
          <a className="mobile-panel-cta" href="#contacts" onClick={() => setMobile(false)}>Обсудить проект <ArrowRight size={15} /></a>
        </div>
      )}
    </header>
  );
}

function ServiceMenu() {
  return (
    <div className="mega-menu">
      <div className="mega-intro">
        <span className="eyebrow">НАШИ ВОЗМОЖНОСТИ</span>
        <strong>IT-решения под задачи бизнеса</strong>
        <span>От инфраструктуры до информационной безопасности.</span>
      </div>
      <div className="mega-grid">
        {services.slice(0, 6).map(({ icon: Icon, title }) => (
          <a key={title} href="#solutions">
            <span className="mega-icon"><Icon size={16} /></span>
            <span>{title}</span>
            <ChevronRight size={13} />
          </a>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero-image" src="/assets/hero-bg.jpg" alt="" />
      <div className="hero-grid" />
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <div className="hero-badge"><span /><Sparkles size={13} /> Технологии, которые работают на ваш бизнес</div>
          <h1>Создаём надёжную<br /><span>IT-инфраструктуру</span><br />для бизнеса будущего</h1>
          <p>Проектируем, внедряем и сопровождаем технологические решения, которые делают бизнес безопаснее, быстрее и эффективнее.</p>
          <div className="hero-actions">
            <a href="#contacts" className="btn btn-primary">Обсудить задачу <ArrowRight size={17} /></a>
            <a href="#solutions" className="btn btn-ghost">Посмотреть решения <ChevronRight size={16} /></a>
          </div>
          <div className="hero-trust">
            <span><Check size={14} /> Работаем с 2009 года</span>
            <span><Check size={14} /> Поддержка 24/7</span>
          </div>
        </div>
        <div className="hero-panel reveal delay-2">
          <div className="floating-card card-main">
            <div className="floating-icon"><ShieldCheck /></div>
            <div><strong>Безопасность</strong><span>в основе каждого решения</span></div>
          </div>
          <div className="floating-card card-small top-card"><BarChart3 /><span>Рост эффективности</span><strong>+35%</strong></div>
          <div className="floating-card card-small bottom-card"><Users /><span>Клиентский подход</span><strong>24/7</strong></div>
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
        </div>
      </div>
      <div className="scroll-hint"><span /> Листайте вниз</div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        <div><strong>15+</strong><span>лет на рынке</span></div>
        <div><strong>100+</strong><span>реализованных проектов</span></div>
        <div><strong>24/7</strong><span>техническая поддержка</span></div>
        <div><strong>4</strong><span>мировых технологических партнёра</span></div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, text, light = false }) {
  return (
    <div className={`section-heading reveal ${light ? "light" : ""}`}>
      <span className="eyebrow">{kicker}</span>
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {text && <p>{text}</p>}
    </div>
  );
}

function Solutions() {
  return (
    <section id="solutions" className="section solutions-section">
      <div className="container">
        <SectionHeading
          kicker="Что мы делаем"
          title="Технологические решения, <em>которые решают задачи</em>"
          text="Не просто поставляем оборудование — строим целостную IT-среду, которую удобно развивать и поддерживать."
        />
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text }, index) => (
            <article className="service-card reveal" style={{ "--delay": `${index * 70}ms` }} key={title}>
              <div className="service-top"><span className="service-icon"><Icon /></span><span className="service-number">0{index + 1}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href="#contacts">Подробнее <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="about" className="section why-section">
      <div className="container why-grid">
        <div className="why-visual reveal">
          <div className="visual-backdrop" />
          <div className="visual-circle circle-one" />
          <div className="visual-circle circle-two" />
          <img src="/assets/logo-large.png" alt="Bolashak Engineering" />
        </div>
        <div>
          <SectionHeading
            kicker="Почему мы"
            title="Партнёр, которому можно <em>доверить технологии</em>"
            text="Сочетаем инженерную экспертизу, внимательное отношение к клиенту и современные технологии, чтобы каждый проект приносил измеримый результат."
          />
          <div className="benefit-list">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <div className="benefit reveal" style={{ "--delay": `${index * 80}ms` }} key={title}>
                <span className="benefit-icon"><Icon /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
          <a href="#contacts" className="btn btn-outline">Поговорить со специалистом <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading
          kicker="Как мы работаем"
          title="От идеи до стабильной <em>системы</em>"
          text="Понятный процесс без лишней бюрократии. Вы знаете, что происходит с проектом на каждом этапе."
        />
        <div className="process-grid">
          {steps.map(([number, title, text], index) => (
            <div className="process-card reveal" style={{ "--delay": `${index * 100}ms` }} key={number}>
              <span className="process-number">{number}</span>
              <div className="process-line" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners-section">
      <div className="container">
        <div className="partners-heading reveal">
          <div><span className="eyebrow">Технологические партнёры</span><h2>Работаем с мировыми брендами</h2></div>
          <p>Используем проверенные решения ведущих производителей оборудования и программного обеспечения.</p>
        </div>
        <div className="partners-row">
          {partners.map(([src, alt], index) => <div className="partner-logo reveal" style={{ "--delay": `${index * 80}ms` }} key={alt}><img src={src} alt={alt} /></div>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventDefault(); setSent(true); };

  return (
    <section id="contacts" className="contact-section">
      <div className="contact-noise" />
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="eyebrow light">Начнём с разговора</span>
          <h2>Расскажите о задаче —<br /><span>мы предложим решение</span></h2>
          <p>Оставьте контакты, и наш специалист свяжется с вами, чтобы обсудить задачу и возможные варианты реализации.</p>
          <div className="contact-points">
            <a href="tel:+77172642767"><Phone size={17} /> +7 (7172) 64-27-67</a>
            <a href="mailto:info@bolashak-engineering.kz"><Send size={17} /> info@bolashak-engineering.kz</a>
          </div>
        </div>
        <div className="contact-form-wrap reveal delay-2">
          {sent ? (
            <div className="success-state"><div className="success-icon"><Check /></div><h3>Заявка отправлена</h3><p>Спасибо! Мы свяжемся с вами в ближайшее время.</p><button onClick={() => setSent(false)}>Отправить ещё</button></div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-head"><span>01</span><div><strong>Оставьте заявку</strong><small>Ответим в рабочее время</small></div></div>
              <label>Ваше имя<input required placeholder="Как к вам обращаться?" /></label>
              <label>Телефон<input required type="tel" placeholder="+7 (___) ___-__-__" /></label>
              <label>Задача<textarea placeholder="Коротко расскажите, что нужно решить" /></label>
              <button className="btn btn-primary form-submit">Получить консультацию <ArrowRight size={17} /></button>
              <small className="privacy">Нажимая кнопку, вы соглашаетесь на обработку контактных данных.</small>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div><img src="/assets/logo-light.png" alt="Bolashak Engineering" className="footer-logo" /><p>Технологические решения для бизнеса. Проектируем, внедряем и сопровождаем.</p></div>
        <div className="footer-links"><a href="#solutions">Услуги</a><a href="#about">О компании</a><a href="#contacts">Контакты</a></div>
        <div className="footer-contact"><span>Астана, ул. Иманова 19</span><a href="tel:+77172642767">+7 (7172) 64-27-67</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Bolashak Engineering</span><span>Все права защищены</span></div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="app">
      <Header />
      <main><Hero /><Stats /><Solutions /><WhyUs /><Process /><Partners /><Contact /></main>
      <Footer />
      <a href="#home" className="back-top" aria-label="Наверх"><ArrowUpRight size={17} /></a>
    </div>
  );
}
