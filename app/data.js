// China in Numbers — every figure the site shows, in one place.
//
// Sources, named the way the pages name them:
//   WB   World Bank, World Development Indicators (values retrieved
//        November 2026; most recent year shown per series)
//   NBS  National Bureau of Statistics of China, annual communiqués
//   IMF  IMF World Economic Outlook, via the Destatis country profile
//   WHO  World Health Organization indicators
// Figures are the latest published at build time; each page
// footnotes the source and year next to the number it uses.

export const HEADLINE = [
  { label: 'Population', value: '1.409 billion', note: 'World Bank, 2024 (1,408,975,000 people)' },
  { label: 'Gross domestic product', value: '$18.75 trillion', note: 'IMF / World Bank, 2024' },
  { label: 'GDP per person', value: '$13,314', note: 'World Bank, 2024' },
  { label: 'Life expectancy', value: '78.0 years', note: 'World Bank, 2024' },
  { label: 'Living in cities', value: '67.0%', note: 'NBS, 2024' },
  { label: 'Land area', value: '9,596,960 km²', note: 'World Bank' },
];

// Population, year-end, millions of people (NBS). The series tells
// the story of the 2021 peak and the gentle decline since.
export const POPULATION_SERIES = [
  { year: 2000, value: 1267.4 },
  { year: 2005, value: 1307.6 },
  { year: 2010, value: 1340.9 },
  { year: 2015, value: 1374.6 },
  { year: 2020, value: 1411.8 },
  { year: 2021, value: 1412.6 },
  { year: 2022, value: 1411.8 },
  { year: 2023, value: 1409.7 },
  { year: 2024, value: 1408.3 },
];

// GDP, current US$ trillions (World Bank; 2024 IMF estimate).
export const GDP_SERIES = [
  { year: 2000, value: 1.21 },
  { year: 2005, value: 2.29 },
  { year: 2010, value: 6.09 },
  { year: 2015, value: 11.06 },
  { year: 2020, value: 14.69 },
  { year: 2024, value: 18.75 },
];

// Share of the population living in urban areas, percent (NBS).
export const URBAN_SERIES = [
  { year: 2000, value: 36.2 },
  { year: 2005, value: 43.0 },
  { year: 2010, value: 49.7 },
  { year: 2015, value: 56.1 },
  { year: 2020, value: 63.9 },
  { year: 2024, value: 67.0 },
];

export const ECONOMY_FACTS = [
  { label: 'Real GDP growth', value: '5.0%', note: '2024, NBS / World Bank' },
  { label: 'Goods exports', value: '$3.58 trillion', note: '2024, customs — the world’s largest' },
  { label: 'Labour force', value: '779.6 million', note: '2024, World Bank' },
  { label: 'Unemployment', value: '4.6%', note: '2024, World Bank modelled' },
  { label: 'Passenger cars built', value: '27.5 million', note: '2024, industry statistics' },
  { label: 'Resident patent filings', value: '1,079 per million people', note: '2023, WIPO via Destatis' },
];

// Shares of GDP by sector, percent, 2024 (NBS).
export const GDP_STRUCTURE = [
  { sector: 'Services', share: 56.7 },
  { sector: 'Industry & construction', share: 36.5 },
  { sector: 'Agriculture', share: 6.8 },
];

export const PEOPLE_FACTS = [
  { label: 'Births', value: '9.54 million', note: '2024, NBS' },
  { label: 'Deaths', value: '10.93 million', note: '2024, NBS' },
  { label: 'Fertility rate', value: '1.00 children per woman', note: '2023, World Bank' },
  { label: 'Life expectancy — women', value: '81.0 years', note: '2024, World Bank' },
  { label: 'Life expectancy — men', value: '75.2 years', note: '2024, World Bank' },
  { label: 'Infant mortality', value: '4 per 1,000 births', note: '2023, World Bank' },
  { label: 'Adult literacy', value: '96.7%', note: 'World Bank' },
  { label: 'Internet users', value: '92 per 100 people', note: '2024, World Bank' },
  { label: 'Mobile subscriptions', value: '131.8 per 100 people', note: '2024, World Bank' },
  { label: 'Physicians', value: '3.1 per 1,000 people', note: '2022, WHO' },
  { label: 'Hospital beds', value: '5.6 per 1,000 people', note: '2023, WHO' },
  { label: 'Pupils per primary teacher', value: '16', note: '2023, UNESCO via Destatis' },
];

// Population by broad age group, percent of total, 2024 (World Bank).
export const AGE_STRUCTURE = [
  { group: 'Aged 0–14', share: 16.0 },
  { group: 'Aged 15–64', share: 69.3 },
  { group: 'Aged 65 and over', share: 14.7 },
];

// Provinces and province-level units by population, millions,
// 2020 national census (NBS). The regions page ranks and explores
// this table; the national total below is the census mainland total.
export const CENSUS_TOTAL = 1411.78;

export const PROVINCES = [
  { name: 'Guangdong', population: 126.01, capital: 'Guangzhou' },
  { name: 'Shandong', population: 101.53, capital: 'Jinan' },
  { name: 'Henan', population: 99.37, capital: 'Zhengzhou' },
  { name: 'Jiangsu', population: 84.75, capital: 'Nanjing' },
  { name: 'Sichuan', population: 83.67, capital: 'Chengdu' },
  { name: 'Hebei', population: 74.61, capital: 'Shijiazhuang' },
  { name: 'Hunan', population: 66.44, capital: 'Changsha' },
  { name: 'Zhejiang', population: 64.57, capital: 'Hangzhou' },
  { name: 'Anhui', population: 61.03, capital: 'Hefei' },
  { name: 'Hubei', population: 57.75, capital: 'Wuhan' },
  { name: 'Guangxi', population: 50.13, capital: 'Nanning' },
  { name: 'Yunnan', population: 47.21, capital: 'Kunming' },
  { name: 'Jiangxi', population: 45.19, capital: 'Nanchang' },
  { name: 'Liaoning', population: 42.59, capital: 'Shenyang' },
  { name: 'Fujian', population: 41.54, capital: 'Fuzhou' },
  { name: 'Shaanxi', population: 39.53, capital: 'Xi’an' },
  { name: 'Guizhou', population: 38.56, capital: 'Guiyang' },
  { name: 'Shanxi', population: 34.92, capital: 'Taiyuan' },
  { name: 'Chongqing', population: 32.05, capital: '— (municipality)' },
  { name: 'Heilongjiang', population: 31.85, capital: 'Harbin' },
  { name: 'Xinjiang', population: 25.85, capital: 'Ürümqi' },
  { name: 'Gansu', population: 25.02, capital: 'Lanzhou' },
  { name: 'Shanghai', population: 24.87, capital: '— (municipality)' },
  { name: 'Jilin', population: 24.07, capital: 'Changchun' },
  { name: 'Inner Mongolia', population: 24.05, capital: 'Hohhot' },
  { name: 'Beijing', population: 21.89, capital: '— (municipality)' },
  { name: 'Tianjin', population: 13.87, capital: '— (municipality)' },
  { name: 'Hainan', population: 10.08, capital: 'Haikou' },
  { name: 'Ningxia', population: 7.20, capital: 'Yinchuan' },
  { name: 'Qinghai', population: 5.92, capital: 'Xining' },
  { name: 'Tibet (Xizang)', population: 3.65, capital: 'Lhasa' },
];

// The largest urban areas, administrative population in millions,
// 2020 census (NBS). Municipalities cover wide areas, countryside
// included — the regions page says so next to the table.
export const BIG_CITIES = [
  { name: 'Chongqing', population: 32.05, note: 'municipality, incl. rural counties' },
  { name: 'Shanghai', population: 24.87, note: 'municipality' },
  { name: 'Beijing', population: 21.89, note: 'capital, municipality' },
  { name: 'Chengdu', population: 20.94, note: 'Sichuan' },
  { name: 'Guangzhou', population: 18.68, note: 'Guangdong' },
  { name: 'Shenzhen', population: 17.56, note: 'Guangdong' },
  { name: 'Tianjin', population: 13.87, note: 'municipality' },
  { name: 'Xi’an', population: 12.95, note: 'Shaanxi' },
  { name: 'Suzhou', population: 12.75, note: 'Jiangsu' },
  { name: 'Wuhan', population: 12.45, note: 'Hubei' },
];
