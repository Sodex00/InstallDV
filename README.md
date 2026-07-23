<div align="center">

# ИнсталлДВ

### Сайт автосервиса в Хабаровске

[![Live Site](https://img.shields.io/badge/Открыть_сайт-installdv.ru-f4511e?style=for-the-badge)](https://installdv.ru)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

</div>

![Главный экран сайта ИнсталлДВ](portfolio/installdv-cover.png)

## О проекте

Адаптивный лендинг автосервиса **«ИнсталлДВ»** в Хабаровске. Сайт помогает быстро ознакомиться с услугами, связаться напрямую с мастером и построить маршрут до сервиса.

**Адрес:** г. Хабаровск, ул. Ленинградская, 62В/1  
**Сайт:** [installdv.ru](https://installdv.ru)

## Возможности

- адаптивная вёрстка для телефонов, планшетов и компьютеров;
- кликабельный номер мастера и фиксированная кнопка звонка на мобильных;
- блоки услуг, преимуществ и контактов;
- ссылка на построение маршрута в Яндекс Картах;
- семантическая HTML-разметка;
- SEO-метаданные и Open Graph;
- структурированные данные Schema.org `AutoRepair`;
- `robots.txt` и XML-карта сайта;
- подтверждение сайта в Яндекс Вебмастере;
- опубликованная production-сборка с HTTPS.

## Технологии

| Инструмент | Назначение |
|---|---|
| React | Компонентный интерфейс |
| TypeScript | Типизация приложения |
| Vite | Разработка и production-сборка |
| Lucide React | Иконки интерфейса |
| CSS | Адаптивная сетка, оформление и анимации |

## Запуск локально

```bash
git clone https://github.com/Sodex00/InstallDV.git
cd InstallDV
npm install
npm run dev
```

Production-сборка:

```bash
npm run build
npm run preview
```

## Структура

```text
src/
├── App.tsx          # компоненты и содержимое страницы
├── main.tsx         # точка входа React
└── styles.css       # дизайн и адаптивность

public/
├── robots.txt
├── sitemap.xml
└── yandex_*.html    # подтверждение Яндекс Вебмастера
```

---

<div align="center">
Сделано для автосервиса «ИнсталлДВ» · Хабаровск
</div>
