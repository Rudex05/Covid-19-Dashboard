// COVID-19 Global Dataset (2020-2023 summary data)
const covidData = {
  global: {
    totalCases: 704753890,
    totalDeaths: 7010681,
    totalRecovered: 675642000,
    activeCases: 22101209,
    criticalCases: 41000,
    vaccinationRate: 64.3,
  },

  monthlyTrend: [
    { month: "Jan 2021", cases: 2400000, deaths: 58000, recovered: 1800000 },
    { month: "Feb 2021", cases: 2100000, deaths: 51000, recovered: 1950000 },
    { month: "Mar 2021", cases: 2900000, deaths: 62000, recovered: 2400000 },
    { month: "Apr 2021", cases: 5200000, deaths: 93000, recovered: 4100000 },
    { month: "May 2021", cases: 4800000, deaths: 88000, recovered: 4200000 },
    { month: "Jun 2021", cases: 3200000, deaths: 72000, recovered: 3000000 },
    { month: "Jul 2021", cases: 3900000, deaths: 68000, recovered: 3500000 },
    { month: "Aug 2021", cases: 5100000, deaths: 74000, recovered: 4600000 },
    { month: "Sep 2021", cases: 4400000, deaths: 70000, recovered: 4000000 },
    { month: "Oct 2021", cases: 3800000, deaths: 58000, recovered: 3500000 },
    { month: "Nov 2021", cases: 4200000, deaths: 55000, recovered: 3900000 },
    { month: "Dec 2021", cases: 7200000, deaths: 61000, recovered: 6100000 },
    { month: "Jan 2022", cases: 15000000, deaths: 58000, recovered: 13000000 },
    { month: "Feb 2022", cases: 11000000, deaths: 52000, recovered: 10500000 },
    { month: "Mar 2022", cases: 8500000, deaths: 41000, recovered: 8100000 },
    { month: "Apr 2022", cases: 6200000, deaths: 30000, recovered: 6000000 },
    { month: "May 2022", cases: 4800000, deaths: 22000, recovered: 4700000 },
    { month: "Jun 2022", cases: 5200000, deaths: 18000, recovered: 5100000 },
  ],

  countries: [
    { name: "USA", cases: 103436829, deaths: 1127152, recovered: 100800000, vaccinated: 70.2, continent: "Americas" },
    { name: "India", cases: 44690708, deaths: 530779, recovered: 44300000, vaccinated: 67.8, continent: "Asia" },
    { name: "France", cases: 39924892, deaths: 166983, recovered: 39500000, vaccinated: 77.4, continent: "Europe" },
    { name: "Germany", cases: 38428945, deaths: 174979, recovered: 38000000, vaccinated: 75.6, continent: "Europe" },
    { name: "Brazil", cases: 37076053, deaths: 699276, recovered: 36200000, vaccinated: 80.1, continent: "Americas" },
    { name: "S. Korea", cases: 30615522, deaths: 34097, recovered: 30400000, vaccinated: 87.2, continent: "Asia" },
    { name: "Japan", cases: 33803572, deaths: 74694, recovered: 33600000, vaccinated: 83.9, continent: "Asia" },
    { name: "Italy", cases: 25761835, deaths: 190923, recovered: 25400000, vaccinated: 80.3, continent: "Europe" },
    { name: "UK", cases: 24642030, deaths: 227003, recovered: 24300000, vaccinated: 74.1, continent: "Europe" },
    { name: "Russia", cases: 22095261, deaths: 390894, recovered: 21600000, vaccinated: 52.2, continent: "Europe" },
    { name: "Turkey", cases: 17004677, deaths: 101252, recovered: 16800000, vaccinated: 64.3, continent: "Asia" },
    { name: "Spain", cases: 13920086, deaths: 121852, recovered: 13700000, vaccinated: 85.5, continent: "Europe" },
    { name: "Vietnam", cases: 11527322, deaths: 43186, recovered: 11400000, vaccinated: 82.3, continent: "Asia" },
    { name: "Australia", cases: 11348990, deaths: 21456, recovered: 11300000, vaccinated: 85.7, continent: "Oceania" },
    { name: "Argentina", cases: 10044957, deaths: 130503, recovered: 9900000, vaccinated: 92.1, continent: "Americas" },
  ],

  continentData: [
    { continent: "Asia", cases: 180000000, deaths: 1400000, vaccinated: 72 },
    { continent: "Europe", cases: 220000000, deaths: 2100000, vaccinated: 74 },
    { continent: "Americas", cases: 180000000, deaths: 2800000, vaccinated: 68 },
    { continent: "Africa", cases: 13000000, deaths: 260000, vaccinated: 24 },
    { continent: "Oceania", cases: 12000000, deaths: 24000, vaccinated: 83 },
  ],

  variants: [
    { name: "Alpha", period: "Q4 2020", severity: 6, transmissibility: 5 },
    { name: "Beta", period: "Q1 2021", severity: 7, transmissibility: 5 },
    { name: "Delta", period: "Q2 2021", severity: 8, transmissibility: 9 },
    { name: "Omicron", period: "Q4 2021", severity: 4, transmissibility: 10 },
    { name: "XBB", period: "Q3 2022", severity: 3, transmissibility: 9 },
  ],

  ageGroups: [
    { group: "0-17", caseShare: 9, deathShare: 0.1, hospitalization: 1.2 },
    { group: "18-29", caseShare: 18, deathShare: 0.4, hospitalization: 3.1 },
    { group: "30-49", caseShare: 26, deathShare: 2.8, hospitalization: 8.4 },
    { group: "50-64", caseShare: 24, deathShare: 11.3, hospitalization: 18.6 },
    { group: "65-74", caseShare: 13, deathShare: 22.8, hospitalization: 28.4 },
    { group: "75+",   caseShare: 10, deathShare: 62.6, hospitalization: 40.3 },
  ]
};
