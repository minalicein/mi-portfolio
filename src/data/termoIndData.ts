export type TermoIndPageId = 1 | 2 | 3 | 4 | 5 | 6;
export type PosFilterId = 'all' | '1' | '4' | '9999';
export type P1RangeId = 'all' | '2024_2025' | '2025_2026';
export type PlantRangeId = 'all' | '2025' | '2026';

export interface BilingualLabel {
  es: string;
  en: string;
}

export interface TermoClient {
  id: string;
  labelEs: string;
  labelEn: string;
  pos: '1' | '4' | '9999';
  periodGroup: '2024_2025' | '2025_2026';
  totalSales: number; // ARS exact
  pendingDebt: number; // ARS exact
  pctPending: number; // 0..100
  isTopSales: boolean;
  isTopDebt: boolean;
}

// Baseline unfiltered totals matching the anonymized source report:
// Total Ventas: $10.783.152.277,68 | Saldo Pendiente: $225.905.318,86 | % Pendiente: 2,09%
export const TERMO_BASE_TOTALS = {
  totalSales: 10783152277.68,
  pendingDebt: 225905318.86,
  pctPending: 2.09,
};

export const TERMO_CLIENTS: TermoClient[] = [
  {
    id: 'Cliente A',
    labelEs: 'Cliente A',
    labelEn: 'Client A',
    pos: '9999',
    periodGroup: '2025_2026',
    totalSales: 1356450000.0,
    pendingDebt: 8130000.0,
    pctPending: 0.6,
    isTopSales: true,
    isTopDebt: false,
  },
  {
    id: 'Cliente B',
    labelEs: 'Cliente B',
    labelEn: 'Client B',
    pos: '9999',
    periodGroup: '2025_2026',
    totalSales: 996866322.6,
    pendingDebt: 97746388.0,
    pctPending: 9.81,
    isTopSales: true,
    isTopDebt: true,
  },
  {
    id: 'Cliente C',
    labelEs: 'Cliente C',
    labelEn: 'Client C',
    pos: '9999',
    periodGroup: '2025_2026',
    totalSales: 831100000.0,
    pendingDebt: 4920000.0,
    pctPending: 0.59,
    isTopSales: true,
    isTopDebt: false,
  },
  {
    id: 'Cliente D',
    labelEs: 'Cliente D',
    labelEn: 'Client D',
    pos: '4',
    periodGroup: '2024_2025',
    totalSales: 691450000.0,
    pendingDebt: 3840000.0,
    pctPending: 0.56,
    isTopSales: true,
    isTopDebt: false,
  },
  {
    id: 'Cliente E',
    labelEs: 'Cliente E',
    labelEn: 'Client E',
    pos: '1',
    periodGroup: '2024_2025',
    totalSales: 582090000.0,
    pendingDebt: 2790000.0,
    pctPending: 0.48,
    isTopSales: true,
    isTopDebt: false,
  },
  {
    id: 'Cliente F',
    labelEs: 'Cliente F',
    labelEn: 'Client F',
    pos: '9999',
    periodGroup: '2025_2026',
    totalSales: 60984000.0,
    pendingDebt: 40656000.0,
    pctPending: 66.67,
    isTopSales: false,
    isTopDebt: true,
  },
  {
    id: 'Cliente G',
    labelEs: 'Cliente G',
    labelEn: 'Client G',
    pos: '9999',
    periodGroup: '2025_2026',
    totalSales: 26553450.0,
    pendingDebt: 26553450.0,
    pctPending: 100.0,
    isTopSales: false,
    isTopDebt: true,
  },
  {
    id: 'Cliente H',
    labelEs: 'Cliente H',
    labelEn: 'Client H',
    pos: '4',
    periodGroup: '2025_2026',
    totalSales: 88166187.02,
    pendingDebt: 16285280.58,
    pctPending: 18.47,
    isTopSales: false,
    isTopDebt: true,
  },
  {
    id: 'Cliente I',
    labelEs: 'Cliente I',
    labelEn: 'Client I',
    pos: '1',
    periodGroup: '2024_2025',
    totalSales: 314832753.9,
    pendingDebt: 12696768.75,
    pctPending: 4.03,
    isTopSales: false,
    isTopDebt: true,
  },
  {
    id: 'Cliente J',
    labelEs: 'Cliente J',
    labelEn: 'Client J',
    pos: '4',
    periodGroup: '2024_2025',
    totalSales: 20890577.62,
    pendingDebt: 10445288.81,
    pctPending: 50.0,
    isTopSales: false,
    isTopDebt: false,
  },
  {
    id: 'Cliente K',
    labelEs: 'Cliente K',
    labelEn: 'Client K',
    pos: '1',
    periodGroup: '2025_2026',
    totalSales: 142500000.0,
    pendingDebt: 1842142.72,
    pctPending: 1.29,
    isTopSales: false,
    isTopDebt: false,
  },
];

// Remainder bucket representing minor accounts so unfiltered KPIs match exact total sales & debt
export const TERMO_OTHER_PORTFOLIO = {
  totalSales:
    TERMO_BASE_TOTALS.totalSales - TERMO_CLIENTS.reduce((acc, c) => acc + c.totalSales, 0),
  pendingDebt: Math.max(
    0,
    TERMO_BASE_TOTALS.pendingDebt - TERMO_CLIENTS.reduce((acc, c) => acc + c.pendingDebt, 0)
  ),
};

export interface OpsMonthDatum {
  key: string;
  monthEs: string;
  monthEn: string;
  year: 2025 | 2026;
  absenteeism?: number; // %
  avgDailyAssembled: number;
  avgDailyDispatched?: number;
  productivityTotal?: number; // T/HH
  totalAssembled?: number;
  totalDispatched?: number;
}

export const OPS_MONTHLY: OpsMonthDatum[] = [
  { key: '2025-05', monthEs: 'May', monthEn: 'May', year: 2025, avgDailyAssembled: 94 },
  {
    key: '2025-06',
    monthEs: 'Jun',
    monthEn: 'Jun',
    year: 2025,
    avgDailyAssembled: 159,
    avgDailyDispatched: 244,
    totalAssembled: 3362,
    totalDispatched: 244,
  },
  {
    key: '2025-07',
    monthEs: 'Jul',
    monthEn: 'Jul',
    year: 2025,
    avgDailyAssembled: 153,
    avgDailyDispatched: 160,
    totalAssembled: 3965,
    totalDispatched: 3670,
  },
  {
    key: '2025-08',
    monthEs: 'Ago',
    monthEn: 'Aug',
    year: 2025,
    absenteeism: 1.7,
    avgDailyAssembled: 193,
    avgDailyDispatched: 182,
    productivityTotal: 1.59,
    totalAssembled: 4052,
    totalDispatched: 3816,
  },
  {
    key: '2025-09',
    monthEs: 'Sep',
    monthEn: 'Sep',
    year: 2025,
    absenteeism: 4.5,
    avgDailyAssembled: 188,
    avgDailyDispatched: 185,
    productivityTotal: 1.27,
    totalAssembled: 4126,
    totalDispatched: 4078,
  },
  {
    key: '2025-10',
    monthEs: 'Oct',
    monthEn: 'Oct',
    year: 2025,
    absenteeism: 8.5,
    avgDailyAssembled: 166,
    avgDailyDispatched: 159,
    productivityTotal: 1.12,
    totalAssembled: 3646,
    totalDispatched: 3497,
  },
  {
    key: '2025-11',
    monthEs: 'Nov',
    monthEn: 'Nov',
    year: 2025,
    absenteeism: 5.6,
    avgDailyAssembled: 168,
    avgDailyDispatched: 144,
    productivityTotal: 1.16,
    totalAssembled: 3196,
    totalDispatched: 2736,
  },
  {
    key: '2025-12',
    monthEs: 'Dic',
    monthEn: 'Dec',
    year: 2025,
    absenteeism: 10.5,
    avgDailyAssembled: 148,
    avgDailyDispatched: 148,
    productivityTotal: 1.14,
    totalAssembled: 3110,
    totalDispatched: 2671,
  },
  {
    key: '2026-01',
    monthEs: 'Ene',
    monthEn: 'Jan',
    year: 2026,
    absenteeism: 8.8,
    avgDailyAssembled: 122,
    avgDailyDispatched: 197,
    productivityTotal: 1.07,
    totalAssembled: 2570,
    totalDispatched: 3542,
  },
  {
    key: '2026-02',
    monthEs: 'Feb',
    monthEn: 'Feb',
    year: 2026,
    absenteeism: 4.2,
    avgDailyAssembled: 175,
    avgDailyDispatched: 187,
    productivityTotal: 1.26,
    totalAssembled: 3154,
    totalDispatched: 3370,
  },
  {
    key: '2026-03',
    monthEs: 'Mar',
    monthEn: 'Mar',
    year: 2026,
    absenteeism: 8.4,
    avgDailyAssembled: 205,
    avgDailyDispatched: 200,
    productivityTotal: 1.14,
    totalAssembled: 3068,
    totalDispatched: 2993,
  },
];

export type ProdLineKey = 'standard' | 'highCap' | 'special';

export interface ProductionMixMonth {
  key: string;
  monthEs: string;
  monthEn: string;
  year: 2025 | 2026;
  standard: number;
  highCap: number;
  special: number;
  total: number;
}

export const PRODUCTION_LINES: {
  key: ProdLineKey;
  labelEs: string;
  labelEn: string;
  shortEs: string;
  shortEn: string;
  color: string;
}[] = [
  {
    key: 'standard',
    labelEs: 'Línea Estándar (50–80 L)',
    labelEn: 'Standard Line (50–80 L)',
    shortEs: 'Estándar',
    shortEn: 'Standard',
    color: '#047857',
  },
  {
    key: 'highCap',
    labelEs: 'Línea Alta Capacidad (100–120 L)',
    labelEn: 'High Capacity (100–120 L)',
    shortEs: 'Alta Cap.',
    shortEn: 'High Cap.',
    color: '#0D9488',
  },
  {
    key: 'special',
    labelEs: 'Línea Eléctrica / Especial',
    labelEn: 'Electric / Special Line',
    shortEs: 'Especial',
    shortEn: 'Special',
    color: '#475569',
  },
];

export const PRODUCTION_MIX: ProductionMixMonth[] = [
  { key: '2025-10', monthEs: 'Oct', monthEn: 'Oct', year: 2025, standard: 30, highCap: 45, special: 31, total: 106 },
  { key: '2025-11', monthEs: 'Nov', monthEn: 'Nov', year: 2025, standard: 1017, highCap: 1005, special: 1174, total: 3196 },
  { key: '2025-12', monthEs: 'Dic', monthEn: 'Dec', year: 2025, standard: 672, highCap: 1156, special: 1282, total: 3110 },
  { key: '2026-01', monthEs: 'Ene', monthEn: 'Jan', year: 2026, standard: 792, highCap: 794, special: 984, total: 2570 },
  { key: '2026-02', monthEs: 'Feb', monthEn: 'Feb', year: 2026, standard: 911, highCap: 1028, special: 1215, total: 3154 },
  { key: '2026-03', monthEs: 'Mar', monthEn: 'Mar', year: 2026, standard: 1640, highCap: 1482, special: 1746, total: 4868 },
  { key: '2026-04', monthEs: 'Abr', monthEn: 'Apr', year: 2026, standard: 637, highCap: 626, special: 725, total: 1988 },
];

export interface SectorProductivity {
  id: string;
  labelEs: string;
  labelEn: string;
  color: string;
  values: { monthEs: string; monthEn: string; year: 2025 | 2026; value: number }[];
}

const P4_MONTHS: { monthEs: string; monthEn: string; year: 2025 | 2026 }[] = [
  { monthEs: 'Ago', monthEn: 'Aug', year: 2025 },
  { monthEs: 'Sep', monthEn: 'Sep', year: 2025 },
  { monthEs: 'Oct', monthEn: 'Oct', year: 2025 },
  { monthEs: 'Nov', monthEn: 'Nov', year: 2025 },
  { monthEs: 'Dic', monthEn: 'Dec', year: 2025 },
  { monthEs: 'Ene', monthEn: 'Jan', year: 2026 },
  { monthEs: 'Feb', monthEn: 'Feb', year: 2026 },
  { monthEs: 'Mar', monthEn: 'Mar', year: 2026 },
];

export const SECTOR_PRODUCTIVITY: SectorProductivity[] = [
  {
    id: 'soldado',
    labelEs: 'Soldado longitudinal',
    labelEn: 'Longitudinal Welding',
    color: '#047857',
    values: [12.61, 10.39, 9.06, 9.81, 9.29, 8.18, 8.13, 11.06].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
  {
    id: 'robot',
    labelEs: 'Robot soldadura',
    labelEn: 'Welding Robot',
    color: '#0D9488',
    values: [12.85, 17.11, 16.7, 16.67, 18.33, 14.27, 16.64, 11.75].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
  {
    id: 'ph',
    labelEs: 'Prueba Hidráulica (PH)',
    labelEn: 'Hydrostatic Test (HT)',
    color: '#334155',
    values: [5.8, 5.6, 4.55, 5.32, 6.71, 4.82, 4.94, 6.16].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
  {
    id: 'enlozado',
    labelEs: 'Enlozado',
    labelEn: 'Enameling',
    color: '#059669',
    values: [7.34, 10.0, 8.07, 9.62, 8.75, 8.46, 8.0, 11.44].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
  {
    id: 'horno',
    labelEs: 'Horno',
    labelEn: 'Kiln / Furnace',
    color: '#475569',
    values: [16.54, 18.82, 16.78, 17.58, 16.72, 16.33, 14.19, 13.86].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
  {
    id: 'armado',
    labelEs: 'Armado',
    labelEn: 'Assembly',
    color: '#0F766E',
    values: [3.11, 3.3, 2.81, 3.12, 3.01, 3.32, 3.28, 2.82].map((v, i) => ({
      ...P4_MONTHS[i],
      value: v,
    })),
  },
];

export interface ProcessEfficiency {
  id: string;
  labelEs: string;
  labelEn: string;
  areaEs: string;
  areaEn: string;
  values: { monthEs: string; monthEn: string; year: 2025 | 2026; value: number }[];
}

export const PROCESS_EFFICIENCY: ProcessEfficiency[] = [
  {
    id: 'armado-l1-3',
    labelEs: 'Armado Línea 1 (3 Op.)',
    labelEn: 'Assembly Line 1 (3 Op.)',
    areaEs: 'Armado',
    areaEn: 'Assembly',
    values: [93, 91, 75, 88, 86, 117, 97, 101].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'armado-l1-2',
    labelEs: 'Armado Línea 1 (2 Op.)',
    labelEn: 'Assembly Line 1 (2 Op.)',
    areaEs: 'Armado',
    areaEn: 'Assembly',
    values: [89, 86, 81, 90, 84, 96, 94, 98].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'armado-l2-3',
    labelEs: 'Armado Línea 2 (3 Op.)',
    labelEn: 'Assembly Line 2 (3 Op.)',
    areaEs: 'Armado',
    areaEn: 'Assembly',
    values: [88, 92, 79, 84, 87, 104, 95, 99].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'enlozado-2',
    labelEs: 'Enlozado (2 Op.)',
    labelEn: 'Enameling (2 Op.)',
    areaEs: 'Superficies',
    areaEn: 'Surface',
    values: [84, 96, 89, 93, 90, 88, 85, 102].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'horno',
    labelEs: 'Horno',
    labelEn: 'Kiln / Furnace',
    areaEs: 'Tratamiento',
    areaEn: 'Thermal',
    values: [94, 103, 95, 99, 96, 92, 87, 89].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'lavado-kit',
    labelEs: 'Lavado Kit',
    labelEn: 'Kit Washing',
    areaEs: 'Preparación',
    areaEn: 'Prep',
    values: [91, 89, 85, 94, 92, 97, 93, 96].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'ph-2',
    labelEs: 'Prueba Hidráulica x2',
    labelEn: 'Hydrostatic Test x2',
    areaEs: 'Calidad',
    areaEn: 'Quality',
    values: [86, 84, 78, 85, 95, 81, 82, 92].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'ph-3',
    labelEs: 'Prueba Hidráulica x3',
    labelEn: 'Hydrostatic Test x3',
    areaEs: 'Calidad',
    areaEn: 'Quality',
    values: [90, 88, 82, 91, 98, 86, 87, 95].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'ph-4',
    labelEs: 'Prueba Hidráulica x4',
    labelEn: 'Hydrostatic Test x4',
    areaEs: 'Calidad',
    areaEn: 'Quality',
    values: [92, 90, 85, 93, 101, 89, 91, 97].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'robot-soldadura',
    labelEs: 'Robot Soldadura',
    labelEn: 'Welding Robot',
    areaEs: 'Soldado',
    areaEn: 'Welding',
    values: [87, 102, 98, 99, 106, 91, 100, 88].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'cuplas-2',
    labelEs: 'Soldado de Cuplas 2',
    labelEn: 'Coupling Welding 2',
    areaEs: 'Soldado',
    areaEn: 'Welding',
    values: [85, 88, 83, 91, 89, 95, 92, 96].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
  {
    id: 'cuplas-3',
    labelEs: 'Soldado de Cuplas 3',
    labelEn: 'Coupling Welding 3',
    areaEs: 'Soldado',
    areaEn: 'Welding',
    values: [92, 94, 87, 93, 91, 99, 97, 103].map((v, i) => ({ ...P4_MONTHS[i], value: v })),
  },
];

export interface OperatorEfficiency {
  id: string;
  labelEs: string;
  labelEn: string;
  sectorEs: string;
  sectorEn: string;
  values: { monthEs: string; monthEn: string; year: 2025 | 2026; value: number }[];
}

const P6_MONTHS_4: { monthEs: string; monthEn: string; year: 2025 | 2026 }[] = [
  { monthEs: 'Oct', monthEn: 'Oct', year: 2025 },
  { monthEs: 'Nov', monthEn: 'Nov', year: 2025 },
  { monthEs: 'Dic', monthEn: 'Dec', year: 2025 },
  { monthEs: 'Ene', monthEn: 'Jan', year: 2026 },
];

export const OPERATOR_EFFICIENCY: OperatorEfficiency[] = [
  {
    id: 'op-01',
    labelEs: 'Operario 01',
    labelEn: 'Operator 01',
    sectorEs: 'Armado L1',
    sectorEn: 'Assembly L1',
    values: [88.4, 91.2, 87.6, 93.1].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-02',
    labelEs: 'Operario 02',
    labelEn: 'Operator 02',
    sectorEs: 'Soldado',
    sectorEn: 'Welding',
    values: [95.2, 92.8, 94.1, 96.5].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-03',
    labelEs: 'Operario 03',
    labelEn: 'Operator 03',
    sectorEs: 'Enlozado',
    sectorEn: 'Enameling',
    values: [81.6, 85.3, 83.9, 80.2].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-04',
    labelEs: 'Operario 04',
    labelEn: 'Operator 04',
    sectorEs: 'Horno',
    sectorEn: 'Kiln',
    values: [97.4, 99.1, 95.8, 91.6].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-05',
    labelEs: 'Operario 05',
    labelEn: 'Operator 05',
    sectorEs: 'Armado L2',
    sectorEn: 'Assembly L2',
    values: [78.9, 83.4, 86.2, 88.0].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-06',
    labelEs: 'Operario 06',
    labelEn: 'Operator 06',
    sectorEs: 'Robot',
    sectorEn: 'Robot',
    values: [101.2, 98.6, 104.3, 96.7].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-07',
    labelEs: 'Operario 07',
    labelEn: 'Operator 07',
    sectorEs: 'Armado L1',
    sectorEn: 'Assembly L1',
    // Exact values shown on Page 6 of the source PDF, anonymized as Operator 07
    values: [84.89, 82.58, 84.47, 79.11].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-08',
    labelEs: 'Operario 08',
    labelEn: 'Operator 08',
    sectorEs: 'Prueba Hidr.',
    sectorEn: 'Hydro Test',
    values: [86.5, 90.4, 93.7, 89.2].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-09',
    labelEs: 'Operario 09',
    labelEn: 'Operator 09',
    sectorEs: 'Soldado',
    sectorEn: 'Welding',
    values: [92.1, 89.5, 90.8, 94.3].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-10',
    labelEs: 'Operario 10',
    labelEn: 'Operator 10',
    sectorEs: 'Enlozado',
    sectorEn: 'Enameling',
    values: [89.0, 93.2, 91.5, 87.8].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-11',
    labelEs: 'Operario 11',
    labelEn: 'Operator 11',
    sectorEs: 'Lavado Kit',
    sectorEn: 'Kit Wash',
    values: [91.3, 94.6, 92.4, 96.2].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
  {
    id: 'op-12',
    labelEs: 'Operario 12',
    labelEn: 'Operator 12',
    sectorEs: 'Armado L2',
    sectorEn: 'Assembly L2',
    values: [83.2, 86.7, 88.9, 91.4].map((v, i) => ({ ...P6_MONTHS_4[i], value: v })),
  },
];

export const TERMO_PAGE_META: {
  id: TermoIndPageId;
  shortEs: string;
  shortEn: string;
  titleEs: string;
  titleEn: string;
  sourceEs: string;
  sourceEn: string;
  descEs: string;
  descEn: string;
  metricEs: string;
  metricEn: string;
}[] = [
  {
    id: 1,
    shortEs: '1 · Finanzas (API)',
    shortEn: '1 · Finance (API)',
    titleEs: 'Finanzas y Cartera de Clientes',
    titleEn: 'Finance & Receivables',
    sourceEs: 'API Simple Tempo',
    sourceEn: 'Simple Tempo API',
    descEs:
      'Ventas acumuladas, saldo pendiente, concentración Top 5 y matriz riesgo/volumen con filtros por punto de venta y período.',
    descEn:
      'Cumulative sales, outstanding balance, Top 5 concentration, and risk/volume matrix filtered by POS and period.',
    metricEs: '$10.783,15 M ventas',
    metricEn: '$10,783.15M sales',
  },
  {
    id: 2,
    shortEs: '2 · Operaciones',
    shortEn: '2 · Operations',
    titleEs: 'Operaciones y Productividad Planta',
    titleEn: 'Plant Operations & Output',
    sourceEs: 'Excel + Power BI',
    sourceEn: 'Excel + Power BI',
    descEs:
      'Ausentismo mensual, ritmo diario de armado y despachos, productividad global (T/HH) y balance del pulmón de producto terminado.',
    descEn:
      'Monthly absenteeism, daily assembly and dispatch rates, overall productivity (U/MH), and finished-goods buffer balance.',
    metricEs: 'May 2025 – Mar 2026',
    metricEn: 'May 2025 – Mar 2026',
  },
  {
    id: 3,
    shortEs: '3 · Mix Producción',
    shortEn: '3 · Production Mix',
    titleEs: 'Producción y Mix de Líneas',
    titleEn: 'Production & Line Mix',
    sourceEs: 'Excel + Power BI',
    sourceEn: 'Excel + Power BI',
    descEs:
      'Rediseño completo del gráfico original sobrecargado: volumen por línea (apilado/agrupado) y participación porcentual 100% legible.',
    descEn:
      'Complete redesign of the cluttered original chart: volume by line (stacked/grouped) and readable 100% mix share.',
    metricEs: '18.992 unidades',
    metricEn: '18,992 units',
  },
  {
    id: 4,
    shortEs: '4 · Por Sector',
    shortEn: '4 · By Sector',
    titleEs: 'Productividad por Sector (T/HH)',
    titleEn: 'Productivity by Sector (U/MH)',
    sourceEs: 'Excel + Power BI',
    sourceEn: 'Excel + Power BI',
    descEs:
      'Comparativo de rendimiento en 6 sectores productivos clave con línea de promedio mensual y selección interactiva.',
    descEn:
      'Performance tracking across 6 key production sectors with monthly average reference line and interactive selection.',
    metricEs: '6 sectores',
    metricEn: '6 sectors',
  },
  {
    id: 5,
    shortEs: '5 · Por Proceso',
    shortEn: '5 · By Process',
    titleEs: 'Eficiencia Real por Proceso / Actividad',
    titleEn: 'Actual Efficiency by Process',
    sourceEs: 'Excel + Power BI',
    sourceEn: 'Excel + Power BI',
    descEs:
      'Evolución mensual frente al objetivo del 100% para 12 actividades de planta con selector rápido en mosaico.',
    descEn:
      'Monthly trend vs. 100% target across 12 plant activities with quick tile selector.',
    metricEs: '12 actividades',
    metricEn: '12 activities',
  },
  {
    id: 6,
    shortEs: '6 · Por Operario',
    shortEn: '6 · By Operator',
    titleEs: 'Eficiencia Real por Operario',
    titleEn: 'Actual Efficiency by Operator',
    sourceEs: 'Excel + Power BI',
    sourceEn: 'Excel + Power BI',
    descEs:
      'Seguimiento individual anonimizado (Operario 01–12) con búsqueda rápida, brecha vs. meta y resumen mensual.',
    descEn:
      'Anonymized individual tracking (Operator 01–12) with instant search, target gap, and monthly summary.',
    metricEs: '12 operarios',
    metricEn: '12 operators',
  },
];
