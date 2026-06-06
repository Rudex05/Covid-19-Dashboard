# 🦠 COVID-19 Analytics Dashboard

A fully interactive, Tableau-style COVID-19 analytics dashboard built with **HTML, CSS, and Chart.js** — designed as a portfolio project for data visualization.

## 🚀 Live Preview

Open `index.html` directly in any browser — no server needed!

> Or host for free on **GitHub Pages** (instructions below).

---

## 📊 Features

| Panel | What's Inside |
|---|---|
| **Overview** | KPI cards with animated counters, monthly trend line chart, case fatality rate bar chart, continent donut chart |
| **Countries** | Sortable table of 15 countries with inline bar charts, continent filter buttons, CFR & vaccination columns |
| **Vaccination** | Country-wise bar chart with color-coded coverage tiers, continent progress bars, key insights cards |
| **Deep Analytics** | Age-group case vs death bar chart, hospitalization radar chart, variant severity/transmissibility cards, key findings grid |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, grid/flexbox, animations
- **JavaScript (ES6)** — Vanilla JS, no frameworks
- **[Chart.js v4](https://www.chartjs.org/)** — All charts (line, bar, doughnut, radar)
- **Google Fonts** — Space Mono + DM Sans

---

## 📁 Project Structure

```
covid19-dashboard/
├── index.html          # Main dashboard file
├── css/
│   └── style.css       # All styles & theming
├── js/
│   └── app.js          # Chart logic & interactivity
├── data/
│   └── covid_data.js   # Dataset (WHO/JHU/OWID)
└── README.md
```

---

## 🌐 Deploy on GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your dashboard will be live at:  
   `https://<your-username>.github.io/<repo-name>/`

---

## 📈 Data Sources

- [World Health Organization (WHO)](https://www.who.int/emergencies/diseases/novel-coronavirus-2019)
- [Johns Hopkins University CSSE](https://github.com/CSSEGISandData/COVID-19)
- [Our World in Data](https://ourworldindata.org/covid-vaccinations)

> **Note:** Data represents summarized statistics from the 2020–2023 period for visualization and portfolio demonstration purposes.

---

## 👨‍💻 Author

**Rudresh** — Engineering Student, PCCE Goa  
Portfolio project · Computer Science · Data Visualization

---

## 📄 License

MIT License — free to use, modify, and distribute.
