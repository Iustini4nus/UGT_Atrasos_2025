import { SalaryTables, Group, Residencia } from './types';

// Data extracted from Acta CP Tablas Salariales 2025
// Values are ANNUAL (14 payments equivalent structure implies totals)

export const SALARY_DATA: SalaryTables = {
  [Group.II]: {
    bands: {
      'Banda I': {
        bandValue: 21916.81,
        levels: [
          { level: 1, salaryBase: 14619.14 },
          { level: 2, salaryBase: 13348.13 },
          { level: 3, salaryBase: 12051.71 },
          { level: 4, salaryBase: 10755.29 },
          { level: 5, salaryBase: 9458.87 },
          { level: 6, salaryBase: 8530.79 },
          { level: 7, salaryBase: 7602.72 },
          { level: 8, salaryBase: 6674.64 },
        ]
      },
      'Banda II': {
        bandValue: 18601.58,
        levels: [
          { level: 1, salaryBase: 10765.68 },
          { level: 2, salaryBase: 9989.88 },
          { level: 3, salaryBase: 9183.37 },
          { level: 4, salaryBase: 8414.44 },
          { level: 5, salaryBase: 7671.72 },
          { level: 6, salaryBase: 6929.00 },
          { level: 7, salaryBase: 6186.29 },
          { level: 8, salaryBase: 5443.57 },
        ]
      }
    },
    // tier1: Trienios 1 to 5, tier2: Trienios 6 to 9 (assuming 6+ uses this rate)
    trienios: {
      1: { tier1: 643.97, tier2: 1094.91 },
      2: { tier1: 614.87, tier2: 1054.61 },
      3: { tier1: 571.79, tier2: 971.49 },
      4: { tier1: 571.79, tier2: 971.49 },
      5: { tier1: 571.79, tier2: 971.49 },
      6: { tier1: 524.10, tier2: 890.61 },
      7: { tier1: 524.10, tier2: 890.61 },
      8: { tier1: 524.10, tier2: 890.61 },
    },
    turnicidad: {
      'Turnicidad A': { 1: 2722.34, 2: 2650.43, 3: 2575.66, 4: 2504.38, 5: 2435.53, 6: 2366.66, 7: 2297.83, 8: 2228.99 },
      'Turnicidad B': { 1: 2413.99, 2: 2350.22, 3: 2283.92, 4: 2220.72, 5: 2159.66, 6: 2098.61, 7: 2037.56, 8: 1976.51 },
      'Turnicidad C': { 1: 1245.17, 2: 1212.28, 3: 1178.08, 4: 1145.48, 5: 1113.99, 6: 1082.50, 7: 1051.01, 8: 1019.51 }
    },
    irregularidad: {
      'Banda I': { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
      'Banda II': { 1: 4416.84, 2: 4300.15, 3: 4178.86, 4: 4063.21, 5: 3951.50, 6: 3839.80, 7: 3728.09, 8: 3616.39 }
    },
    jornadaPartida: {
      'Banda I': { 1: 3266.31, 2: 3152.69, 3: 3036.79, 4: 2920.89, 5: 2804.99, 6: 2722.02, 7: 2639.05, 8: 2556.08 },
      'Banda II': { 1: 2625.43, 2: 2556.08, 3: 2483.97, 4: 2415.23, 5: 2348.83, 6: 2282.43, 7: 2216.03, 8: 2149.64 }
    },
    especialResponsabilidad: {
      'Banda I': { 1: 5206.37, 2: 5025.26, 3: 4840.52, 4: 4655.78, 5: 4471.04, 6: 4338.78, 7: 4206.53, 8: 4074.28 },
      'Banda II': { 1: 3817.74, 2: 3716.89, 3: 3612.04, 4: 3512.08, 5: 3415.53, 6: 3318.98, 7: 3222.42, 8: 3125.87 }
    },
    residencia: {
      [Residencia.PALMA]: { 1: 1320.09, 2: 1320.09, 3: 1320.09, 4: 1320.09, 5: 1320.09, 6: 1320.09, 7: 1320.09, 8: 1320.09 },
      [Residencia.RESTO_BALEARES]: { 1: 1320.09, 2: 1320.09, 3: 1320.09, 4: 1320.09, 5: 1320.09, 6: 1320.09, 7: 1320.09, 8: 1320.09 },
      [Residencia.CANARIAS_CAPITALES]: { 1: 1452.10, 2: 1452.10, 3: 1452.10, 4: 1452.10, 5: 1452.10, 6: 1452.10, 7: 1452.10, 8: 1452.10 },
      [Residencia.RESTO_CANARIAS]: { 1: 2335.74, 2: 2335.74, 3: 2335.74, 4: 2335.74, 5: 2335.74, 6: 2335.74, 7: 2335.74, 8: 2335.74 },
      [Residencia.CEUTA_MELILLA]: { 1: 5939.06, 2: 5939.06, 3: 5939.06, 4: 5939.06, 5: 5939.06, 6: 5939.06, 7: 5939.06, 8: 5939.06 }
    },
    trieniosResidencia: {
      [Residencia.RESTO_CANARIAS]: { 1: 551.76, 2: 551.76, 3: 551.76, 4: 417.26, 5: 417.26, 6: 417.26, 7: 551.76, 8: 551.76 },
      [Residencia.CEUTA_MELILLA]: { 1: 789.14, 2: 789.14, 3: 789.14, 4: 602.31, 5: 602.31, 6: 602.31, 7: 789.14, 8: 789.14 }
    }
  },
  [Group.III]: {
    bands: {
      'Banda I': {
        bandValue: 16304.17,
        levels: [
          { level: 1, salaryBase: 10072.91 },
          { level: 2, salaryBase: 9295.59 },
          { level: 3, salaryBase: 8518.28 },
          { level: 4, salaryBase: 7740.97 },
          { level: 5, salaryBase: 7166.22 },
          { level: 6, salaryBase: 6685.63 },
          { level: 7, salaryBase: 6239.37 },
        ]
      },
      'Banda II': {
        bandValue: 15082.77,
        levels: [
          { level: 1, salaryBase: 8421.95 },
          { level: 2, salaryBase: 7934.50 },
          { level: 3, salaryBase: 7460.78 },
          { level: 4, salaryBase: 6956.82 },
          { level: 5, salaryBase: 6544.89 },
          { level: 6, salaryBase: 6167.29 },
          { level: 7, salaryBase: 5824.01 },
        ]
      },
      'Banda III': {
        bandValue: 14064.93,
        levels: [
          { level: 1, salaryBase: 7329.01 },
          { level: 2, salaryBase: 6841.85 },
          { level: 3, salaryBase: 6344.94 },
          { level: 4, salaryBase: 5848.04 },
          { level: 5, salaryBase: 5523.70 },
          { level: 6, salaryBase: 5249.08 },
          { level: 7, salaryBase: 4906.98 },
        ]
      }
    },
    trienios: {
      1: { tier1: 445.88, tier2: 757.65 },
      2: { tier1: 445.88, tier2: 757.65 },
      3: { tier1: 445.88, tier2: 757.65 },
      4: { tier1: 445.88, tier2: 757.65 },
      5: { tier1: 417.68, tier2: 709.79 },
      6: { tier1: 417.68, tier2: 709.79 },
      7: { tier1: 417.68, tier2: 709.79 },
    },
    turnicidad: {
      'Turnicidad A': { 1: 2445.16, 2: 2373.10, 3: 2301.04, 4: 2229.01, 5: 2157.06, 6: 2131.16, 7: 2058.95 },
      'Turnicidad B': { 1: 2168.30, 2: 2104.30, 3: 2040.41, 4: 1976.47, 5: 1929.27, 6: 1889.76, 7: 1853.08 },
      'Turnicidad C': { 1: 1118.39, 2: 1085.43, 3: 1052.47, 4: 1019.51, 5: 995.20, 6: 974.77, 7: 955.76 }
    },
    irregularidad: {
      'Banda I': { 1: 3967.11, 2: 3850.21, 3: 3733.30, 4: 3616.39, 5: 3529.95, 6: 3457.67, 7: 3390.55 },
      'Banda II': { 1: 3535.11, 2: 3461.80, 3: 3390.55, 4: 3314.75, 5: 3252.80, 6: 3196.01, 7: 3144.38 },
      'Banda III': { 1: 3217.65, 2: 3144.38, 3: 3069.65, 4: 2994.91, 5: 0, 6: 0, 7: 0 }
    },
    jornadaPartida: {
      'Banda I': { 1: 2358.11, 2: 2288.62, 3: 2219.13, 4: 2149.64, 5: 2098.25, 6: 2055.29, 7: 2015.39 },
      'Banda II': { 1: 2101.32, 2: 2057.74, 3: 2015.39, 4: 1970.34, 5: 1933.51, 6: 1899.76, 7: 1869.07 },
      'Banda III': { 1: 1912.62, 2: 1869.07, 3: 1824.64, 4: 1780.22, 5: 1751.22, 6: 1726.67, 7: 1696.09 }
    },
    especialResponsabilidad: {
      'Banda I': { 1: 3096.67, 2: 3005.41, 3: 2914.16, 4: 2822.90, 5: 0, 6: 0, 7: 0 },
      'Banda II': { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
      'Banda III': { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 }
    },
    residencia: {
      [Residencia.PALMA]: { 1: 1123.20, 2: 1123.20, 3: 1123.20, 4: 1123.20, 5: 1123.20, 6: 1123.20, 7: 1123.20 },
      [Residencia.RESTO_BALEARES]: { 1: 1123.20, 2: 1123.20, 3: 1123.20, 4: 1123.20, 5: 1123.20, 6: 1123.20, 7: 1123.20 },
      [Residencia.CANARIAS_CAPITALES]: { 1: 1235.52, 2: 1235.52, 3: 1235.52, 4: 1235.52, 5: 1235.52, 6: 1235.52, 7: 1235.52 },
      [Residencia.RESTO_CANARIAS]: { 1: 1987.25, 2: 1987.25, 3: 1987.25, 4: 1987.25, 5: 1987.25, 6: 1987.25, 7: 1987.25 },
      [Residencia.CEUTA_MELILLA]: { 1: 4789.35, 2: 4789.35, 3: 4789.35, 4: 4789.35, 5: 4789.35, 6: 4789.35, 7: 4789.35 }
    },
    trieniosResidencia: {
      [Residencia.RESTO_CANARIAS]: { 1: 339.59, 2: 339.59, 3: 339.59, 4: 339.59, 5: 339.59, 6: 231.80, 7: 339.59 },
      [Residencia.CEUTA_MELILLA]: { 1: 483.08, 2: 483.08, 3: 483.08, 4: 483.08, 5: 483.08, 6: 325.41, 7: 483.08 }
    }
  }
};