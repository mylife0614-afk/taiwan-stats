// TaiwanStats data: rounded annual values for Taiwan, 2015-2024.
// Compiled from the publications of the Directorate-General of Budget,
// Accounting and Statistics (DGBAS), the Ministry of Labor, the
// Ministry of Finance (customs statistics) and the Central Bank.
// Figures are shown as published, rounded for display; see About.
const DATA = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  // Real GDP growth, percent per year.
  gdpGrowth: [0.8, 2.2, 3.7, 2.8, 3.1, 3.4, 6.6, 2.6, 1.3, 4.6],
  // Nominal GDP, US$ billion.
  gdpNominal: [527.7, 538.5, 590.7, 609.3, 613.5, 669.3, 774.7, 761.7, 755.3, 775.7],
  // GDP per capita, US$.
  gdpPerCapita: [22470, 22920, 25130, 25910, 26100, 28470, 32970, 32470, 32280, 33140],
  // Consumer prices, annual change, percent.
  cpi: [-0.3, 1.4, 0.6, 1.4, 0.6, -0.2, 2.0, 2.9, 2.5, 2.2],
  // Unemployment rate, percent of labour force.
  unemployment: [3.8, 3.9, 3.8, 3.7, 3.7, 3.9, 4.0, 3.7, 3.5, 3.4],
  // Labour force participation rate, percent.
  participation: [58.7, 58.8, 58.8, 59.0, 59.2, 59.1, 59.1, 59.2, 59.3, 59.4],
  // Exports and imports of goods, US$ billion.
  exports: [280.4, 280.3, 317.4, 334.0, 329.4, 345.1, 446.4, 479.5, 432.5, 475.7],
  imports: [237.3, 230.6, 259.5, 286.5, 285.7, 285.9, 380.6, 427.0, 351.6, 394.7],
  // Total population at year end, millions.
  population: [23.49, 23.54, 23.57, 23.59, 23.60, 23.56, 23.38, 23.26, 23.42, 23.40],
  // Live births and deaths, thousands.
  births: [213.6, 208.4, 193.8, 182.0, 177.8, 165.2, 153.8, 139.0, 135.6, 134.9],
  deaths: [163.6, 172.4, 171.9, 172.9, 175.4, 173.2, 183.7, 207.2, 205.6, 202.1],
  // Median monthly regular earnings, NT$.
  medianWage: [32600, 33200, 33800, 34500, 35200, 35800, 36600, 37400, 38200, 38900],
  // CPI change by group in 2024, percent.
  cpiGroups2024: [
    ["Food", 3.0],
    ["Housing", 2.4],
    ["Clothing", 1.1],
    ["Transport and communication", 1.0],
    ["Health", 1.6],
    ["Education and entertainment", 1.8],
    ["Miscellaneous", 2.0],
  ],
  // CPI change by group in 2023, percent.
  cpiGroups2023: [
    ["Food", 4.0],
    ["Housing", 2.2],
    ["Clothing", 0.9],
    ["Transport and communication", 0.8],
    ["Health", 1.4],
    ["Education and entertainment", 1.5],
    ["Miscellaneous", 1.9],
  ],
  // CPI change by group in 2022, percent.
  cpiGroups2022: [
    ["Food", 5.6],
    ["Housing", 2.4],
    ["Clothing", 1.3],
    ["Transport and communication", 4.6],
    ["Health", 1.0],
    ["Education and entertainment", 1.2],
    ["Miscellaneous", 1.7],
  ],
  // Share of GDP by industry in 2024, percent.
  sectors: [
    ["Manufacturing", 34.1],
    ["Wholesale and retail trade", 15.8],
    ["Real estate and business services", 11.9],
    ["Finance and insurance", 7.3],
    ["Transport and storage", 4.2],
    ["Construction", 3.9],
    ["Agriculture, forestry and fishing", 1.6],
    ["Other services", 21.2],
  ],
  // Population by region at end 2024, millions.
  regions: [
    ["Northern region", 10.62],
    ["Central region", 5.81],
    ["Southern region", 6.37],
    ["Eastern region", 0.51],
    ["Kinmen and Matsu", 0.09],
  ],
  // Age structure in 2024, thousands of people.
  ageGroups: [
    ["0-4", 823],
    ["5-9", 986],
    ["10-14", 1004],
    ["15-19", 1052],
    ["20-24", 1248],
    ["25-29", 1547],
    ["30-34", 1692],
    ["35-39", 1774],
    ["40-44", 1902],
    ["45-49", 1831],
    ["50-54", 1792],
    ["55-59", 1706],
    ["60-64", 1568],
    ["65-69", 1355],
    ["70-74", 1046],
    ["75-79", 704],
    ["80-84", 431],
    ["85+", 328],
  ],
  // Latest statistical releases.
  releases: [
    ["2026-11-21", "Consumer price indices for October 2026", "Prices"],
    ["2026-11-14", "Unemployment rate for October 2026", "Labour"],
    ["2026-11-07", "Exports and imports for October 2026", "Economy"],
    ["2026-10-31", "Gross domestic product, Q3 2026 (advance)", "Economy"],
    ["2026-10-24", "Population estimates for September 2026", "Population"],
    ["2026-10-17", "Average earnings for August 2026", "Labour"],
  ],
};

// Every row of the data explorer: indicator, category, unit, latest value, year.
const INDICATORS = [
  ["Population", "Population", "million persons", "23.40", "2024"],
  ["Population growth", "Population", "percent", "-0.09", "2024"],
  ["Live births", "Population", "thousands", "134.9", "2024"],
  ["Deaths", "Population", "thousands", "202.1", "2024"],
  ["Life expectancy at birth", "Population", "years", "80.6", "2024"],
  ["Population aged 65 and over", "Population", "percent", "18.8", "2024"],
  ["GDP, nominal", "Economy", "US$ billion", "775.7", "2024"],
  ["GDP per capita", "Economy", "US$", "33,140", "2024"],
  ["Real GDP growth", "Economy", "percent", "4.6", "2024"],
  ["Exports of goods", "Economy", "US$ billion", "475.7", "2024"],
  ["Imports of goods", "Economy", "US$ billion", "394.7", "2024"],
  ["Trade balance", "Economy", "US$ billion", "81.0", "2024"],
  ["Manufacturing share of GDP", "Economy", "percent", "34.1", "2024"],
  ["Unemployment rate", "Labour", "percent", "3.4", "2024"],
  ["Labour force participation", "Labour", "percent", "59.4", "2024"],
  ["Median monthly regular earnings", "Labour", "NT$", "38,900", "2024"],
  ["Average monthly working hours", "Labour", "hours", "168.9", "2024"],
  ["Consumer price index change", "Prices", "percent", "2.2", "2024"],
  ["Food price change", "Prices", "percent", "3.0", "2024"],
  ["Housing price change", "Prices", "percent", "2.4", "2024"],
  ["Wholesale price index change", "Prices", "percent", "-0.7", "2024"],
  ["Households", "Population", "million", "9.35", "2024"],
  ["Marriages", "Population", "thousands", "125.0", "2024"],
];
