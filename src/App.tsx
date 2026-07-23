import { ArrowRight, BatteryCharging, Check, ChevronRight, Clock3, Cpu, MapPin, Menu, Phone, ShieldCheck, Sparkles, Wrench, X, Zap } from 'lucide-react'
import { useState } from 'react'

const phoneDisplay = '+7 (4212) 67-28-38'
const phoneHref = 'tel:+74212672838'
const mapHref = 'https://yandex.ru/maps/?text=Хабаровск%2C%20Ленинградская%2062В%2F1'

const services = [
  { icon: Cpu, title: 'Диагностика', text: 'Компьютерная диагностика автомобиля, поиск ошибок и точное определение неисправности.' },
  { icon: Zap, title: 'Автоэлектрика', text: 'Ремонт электрики, поиск утечек, восстановление проводки и электронных систем.' },
  { icon: BatteryCharging, title: 'Доп. оборудование', text: 'Установка сигнализаций, камер, парктроников, света и другого оборудования.' },
  { icon: Wrench, title: 'Ремонт автомобиля', text: 'Обслуживание и ремонт узлов автомобиля с предварительным согласованием работ.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="logo" href="#top" aria-label="ИнсталлДВ — на главную">
          <span className="logo-mark"><Wrench size={20} /></span>
          <span>ИНСТАЛЛ<span>ДВ</span></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Главная навигация">
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#about" onClick={closeMenu}>О сервисе</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
          <a className="nav-phone" href={phoneHref}><Phone size={16} /> {phoneDisplay}</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-content">
            <div className="eyebrow"><span /> Автосервис в Хабаровске</div>
            <h1>Ваш автомобиль<br />в <em>надёжных руках</em></h1>
            <p>Диагностика, автоэлектрика, ремонт и установка дополнительного оборудования. Честно объясняем, согласовываем стоимость — и только потом приступаем к работе.</p>
            <div className="hero-actions">
              <a className="button primary" href={phoneHref}><Phone size={19} /> Позвонить мастеру</a>
              <a className="button secondary" href="#services">Наши услуги <ArrowRight size={18} /></a>
            </div>
            <div className="hero-facts">
              <div><ShieldCheck /><span><b>Гарантия</b> на работы</span></div>
              <div><MapPin /><span><b>Центр города</b> Ленинградская, 62В/1</span></div>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <div><span className="section-number">01</span><div className="eyebrow">Что мы делаем</div></div>
            <h2>Всё необходимое<br />для вашего автомобиля</h2>
            <p>Берём в работу легковые автомобили разных марок. Перед ремонтом находим причину неисправности и предлагаем понятное решение.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <article className="service-card" key={title}>
                <span className="card-index">0{index + 1}</span>
                <div className="service-icon"><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={phoneHref} aria-label={`Записаться на услугу ${title}`}>Записаться <ChevronRight size={16} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-visual">
            <div className="garage-sign"><Sparkles /><span>ИНСТАЛЛ<em>ДВ</em></span><small>АВТОСЕРВИС</small></div>
          </div>
          <div className="about-content">
            <div className="eyebrow">Почему выбирают нас</div>
            <h2>Работаем на результат,<br />а не на количество</h2>
            <p>Наша задача — вернуть автомобиль в исправное состояние и сделать так, чтобы вам не пришлось возвращаться с той же проблемой.</p>
            <ul>
              <li><span><Check /></span><div><b>Понятная диагностика</b><small>Покажем неисправность и объясним варианты ремонта</small></div></li>
              <li><span><Check /></span><div><b>Стоимость до начала работ</b><small>Никаких неожиданных услуг в итоговом счёте</small></div></li>
              <li><span><Check /></span><div><b>Связь напрямую с мастером</b><small>Без колл-центров и долгого ожидания ответа</small></div></li>
            </ul>
            <a className="text-link" href={phoneHref}>Обсудить неисправность <ArrowRight /></a>
          </div>
        </section>

        <section className="contacts section" id="contacts">
          <div className="contact-copy">
            <span className="section-number">03</span>
            <div className="eyebrow">Приезжайте к нам</div>
            <h2>Запишитесь на удобное время</h2>
            <p>Позвоните мастеру, коротко опишите проблему — подскажем по срокам и согласуем время визита.</p>
            <a className="big-phone" href={phoneHref}>{phoneDisplay}</a>
            <span className="phone-caption">Прямой номер мастера</span>
          </div>
          <div className="contact-card">
            <div className="contact-row"><span><MapPin /></span><div><small>Адрес</small><b>г. Хабаровск,<br />ул. Ленинградская, 62В/1</b></div></div>
            <div className="contact-row"><span><Clock3 /></span><div><small>Режим работы</small><b>Уточните время визита<br />по телефону</b></div></div>
            <a className="button primary full" href={mapHref} target="_blank" rel="noreferrer">Построить маршрут <ArrowRight /></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#top"><span className="logo-mark"><Wrench size={20} /></span><span>ИНСТАЛЛ<span>ДВ</span></span></a>
        <p>Автосервис в Хабаровске · Ленинградская, 62В/1</p>
        <a href={phoneHref}>{phoneDisplay}</a>
      </footer>

      <a className="mobile-call" href={phoneHref}><Phone /> <span>Позвонить мастеру</span></a>
    </div>
  )
}

export default App
