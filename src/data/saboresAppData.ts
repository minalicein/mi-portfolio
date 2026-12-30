export const APP_COLORS = {
  ink: '#1E252B',
  slate: '#53737E',
  slateLight: '#8CA3AA',
  slateMuted: '#A8B7BC',
  gold: '#CE9F45',
  goldSoft: '#E9CE8B',
  goldBg: '#F6ECCF',
  emerald: '#167C5B',
  emeraldSoft: '#E0F1EA',
  terracotta: '#C84E41',
  terracottaSoft: '#FBE7E4',
  amber: '#C48A28',
  charcoal: '#212A31',
  line: 'rgba(30,37,43,0.10)',
  grid: 'rgba(30,37,43,0.08)',
  surface: 'rgba(255,255,255,0.72)',
  surfaceSolid: '#F7F5EF',
  backdropBase: '#E9E6DE',
} as const;

export type AppSectionId =
  | 'dashboard'
  | 'combustible'
  | 'citaciones'
  | 'liquidacion'
  | 'gastos-unidades'
  | 'distribucion'
  | 'personal'
  | 'unidades';

export type DashboardSubTab = 'presentismo' | 'horas-extra' | 'detenciones' | 'quadminds';
export type DistribucionSubTab = 'visualizacion' | 'gastos' | 'viajes' | 'imputacion';

export interface NavGroupDef {
  label: string;
  items: { id: AppSectionId; title: string; subtitle: string }[];
}

export const APP_NAV_GROUPS: NavGroupDef[] = [
  {
    label: 'Gerencia',
    items: [{ id: 'dashboard', title: 'Dashboard', subtitle: 'Tableros gerenciales' }],
  },
  {
    label: 'Operación',
    items: [
      { id: 'combustible', title: 'Combustible', subtitle: 'Consumo y costos' },
      { id: 'citaciones', title: 'Citaciones', subtitle: 'Unidades y dotación' },
    ],
  },
  {
    label: 'Administración',
    items: [
      { id: 'liquidacion', title: 'Liquidación', subtitle: 'Novedades por período' },
      {
        id: 'gastos-unidades',
        title: 'Gastos de Unidades',
        subtitle: 'Talleres y presupuestos',
      },
      {
        id: 'distribucion',
        title: 'Distribución de Módulos',
        subtitle: 'Gastos, viajes e imputación',
      },
    ],
  },
  {
    label: 'Maestros',
    items: [
      { id: 'personal', title: 'Personal', subtitle: 'Nómina oficial y altas' },
      { id: 'unidades', title: 'Unidades', subtitle: 'Flota oficial y plantas' },
    ],
  },
];

/* ── PAGE 2: PRESENTISMO ── */
export const PRESENTISMO_TREND_12D = {
  labels: ['9 dic', '10 dic', '11 dic', '12 dic', '13 dic', '14 dic', '15 dic', '16 dic', '17 dic', '18 dic', '19 dic'],
  presentismo: [87, 92, 93, 90, 86, 85, 95, 93, 96, 88, 89],
  tardanzas: [57, 48, 53, 60, 40, 68, 53, 61, 56, 54, 44],
};

export const PRESENTISMO_PUNTUALIDAD: Record<
  '0m' | '±5m' | '±10m',
  { label: string; pct: string; count: string; value: number; color: string }[]
> = {
  '0m': [
    { label: 'Anticipado', pct: '43,0%', count: '2.432', value: 2432, color: APP_COLORS.gold },
    { label: 'A tiempo', pct: '2,4%', count: '135', value: 135, color: APP_COLORS.emerald },
    { label: 'Tarde', pct: '54,6%', count: '3.088', value: 3088, color: APP_COLORS.terracotta },
  ],
  '±5m': [
    { label: 'Anticipado', pct: '38,4%', count: '2.171', value: 2171, color: APP_COLORS.gold },
    { label: 'A tiempo', pct: '29,2%', count: '1.651', value: 1651, color: APP_COLORS.emerald },
    { label: 'Tarde', pct: '32,4%', count: '1.833', value: 1833, color: APP_COLORS.terracotta },
  ],
  '±10m': [
    { label: 'Anticipado', pct: '31,1%', count: '1.759', value: 1759, color: APP_COLORS.gold },
    { label: 'A tiempo', pct: '48,7%', count: '2.754', value: 2754, color: APP_COLORS.emerald },
    { label: 'Tarde', pct: '20,2%', count: '1.142', value: 1142, color: APP_COLORS.terracotta },
  ],
};

export const AUSENTES_MOTIVO = [
  { label: 'Sin justificación', value: 222, color: APP_COLORS.terracotta },
  { label: 'Licencia Médica', value: 144, color: APP_COLORS.slate },
  { label: 'ART', value: 106, color: APP_COLORS.gold },
  { label: 'Suspendido', value: 66, color: APP_COLORS.slateLight },
];

export const AUSENCIAS_DIA = [
  { label: 'Lun', value: 74, highlight: false },
  { label: 'Mar', value: 76, highlight: false },
  { label: 'Mié', value: 87, highlight: true },
  { label: 'Jue', value: 78, highlight: false },
  { label: 'Vie', value: 82, highlight: false },
  { label: 'Sáb', value: 69, highlight: false },
  { label: 'Dom', value: 72, highlight: false },
];

export const HE_TURNO = [
  { label: 'TM', value: 0.64, color: APP_COLORS.charcoal },
  { label: 'TN', value: 0.61, color: APP_COLORS.slate },
  { label: 'TT', value: 0.66, color: APP_COLORS.gold },
];

export const PRESENTISMO_EMPLEADOS = [
  { name: 'BORDON MANUEL', role: 'AYUDANTE', sede: 'Planta Norte', pct: 82.1, aus: 15 },
  { name: 'ARRIETA BRUNO', role: 'AYUDANTE', sede: 'Planta Norte', pct: 86.5, aus: 13 },
  { name: 'LARA DIEGO', role: 'COORDINADOR', sede: 'Planta Sur', pct: 86.8, aus: 12 },
  { name: 'ESTEVEZ MATIAS', role: 'CHOFER', sede: 'Planta Oeste', pct: 87.1, aus: 12 },
  { name: 'LARA ROBERTO', role: 'AYUDANTE', sede: 'Planta Sur', pct: 87.5, aus: 12 },
  { name: 'CAMACHO MIGUEL', role: 'CHOFER', sede: 'Planta Oeste', pct: 89.2, aus: 9 },
  { name: 'OROZCO GABRIEL', role: 'AYUDANTE', sede: 'Planta Sur', pct: 91.4, aus: 7 },
  { name: 'MENDEZ RUBEN', role: 'CHOFER', sede: 'Planta Norte', pct: 94.0, aus: 5 },
];

/* ── PAGE 3: HORAS EXTRA ── */
export const HE_PERIODO = [
  { label: 'sep 2026', s50: 1280, s100: 224 },
  { label: 'oct 2026', s50: 1205, s100: 203 },
  { label: 'nov 2026', s50: 1265, s100: 194 },
  { label: 'dic 2026', s50: 1180, s100: 203 },
];

export const HE_CATEGORIA = [
  { label: 'Ayudante', s50: 2193, s100: 348, pagadas: 1239, banco: 1302, fullName: 'Ayudante de Chofer' },
  { label: 'Chofer', s50: 1093, s100: 204, pagadas: 631, banco: 666, fullName: 'Chofer' },
  { label: 'Ayud. Prueba', s50: 879, s100: 138, pagadas: 484, banco: 533, fullName: 'Ayudante de Chofer a Prueba' },
  { label: 'Chofer Prueba', s50: 573, s100: 103, pagadas: 321, banco: 355, fullName: 'Chofer a Prueba' },
  { label: 'Coord. Logístico', s50: 192, s100: 31, pagadas: 121, banco: 102, fullName: 'Coordinador Logístico' },
];

export const HE_LOGISTICA = [
  { label: 'Planta Sur', s50: 1795, s100: 291 },
  { label: 'Planta Oeste', s50: 1648, s100: 283 },
  { label: 'Planta Norte', s50: 1487, s100: 250 },
];

export const HE_TOP_PERSONAL = [
  { name: 'MOYANO, ERIC', s50: 102, s100: 18 },
  { name: 'BERMUDEZ, RAUL', s50: 99, s100: 17 },
  { name: 'OROZCO, GABRIEL', s50: 95, s100: 18 },
  { name: 'BUSTOS, DARIO', s50: 96, s100: 16 },
  { name: 'DOMINGO, RAFAEL', s50: 94, s100: 16 },
  { name: 'MENDEZ, RUBEN', s50: 76, s100: 32 },
  { name: 'IBARRA, FABIAN', s50: 90, s100: 16 },
  { name: 'GALVAN, RAFAEL', s50: 88, s100: 18 },
  { name: 'CORDOBA, JULIAN', s50: 86, s100: 14 },
  { name: 'CAMACHO, MIGUEL', s50: 82, s100: 16 },
  { name: 'TAPIA, LUCAS', s50: 79, s100: 16 },
  { name: 'CELEDON, PABLO', s50: 77, s100: 14 },
  { name: 'PARRA, HUGO', s50: 74, s100: 15 },
  { name: 'GODOS, CLAUDIO', s50: 72, s100: 14 },
  { name: 'RODRIGUEZ, IVAN', s50: 70, s100: 13 },
];

/* ── PAGE 4: DETENCIONES ── */
export const DETENCIONES_SERIES = {
  labels: ['01/10', '06/10', '10/10', '15/10', '19/10', '24/10', '28/10', '02/11', '06/11', '11/11', '15/11', '20/11', '24/11', '29/11', '03/12', '08/12', '12/12', '17/12'],
  hours: [98, 72, 110, 86, 102, 78, 95, 112, 82, 104, 66, 91, 96, 84, 109, 88, 76, 97],
  trend: [92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92],
};

export const DETENCIONES_UBICACION = [
  { label: 'Planta Norte', value: 985, text: '985:01:43', color: APP_COLORS.terracotta },
  { label: 'Depósito Papel', value: 965, text: '965:16:22', color: APP_COLORS.gold },
  { label: 'Plataforma Este', value: 943, text: '942:53:25', color: APP_COLORS.slate },
  { label: 'Nodo Litoral', value: 931, text: '930:55:02', color: APP_COLORS.slateLight },
  { label: 'Centro Oeste', value: 925, text: '924:36:17', color: APP_COLORS.slateLight },
  { label: 'Planta Oeste', value: 925, text: '924:31:06', color: APP_COLORS.slateLight },
  { label: 'Playa Central', value: 904, text: '903:46:59', color: APP_COLORS.slateMuted },
  { label: 'Base Sur', value: 898, text: '897:58:20', color: APP_COLORS.slateMuted },
];

export const DETENCIONES_LOCAL_TURNO = [
  { label: 'Norte', interplanta: 438, distribucion: 547 },
  { label: 'Dep. Papel', interplanta: 398, distribucion: 567 },
  { label: 'Plat. Este', interplanta: 416, distribucion: 527 },
  { label: 'Litoral', interplanta: 418, distribucion: 513 },
  { label: 'C. Oeste', interplanta: 422, distribucion: 502 },
  { label: 'Oeste', interplanta: 415, distribucion: 510 },
  { label: 'Playa Cent.', interplanta: 404, distribucion: 500 },
  { label: 'Base Sur', interplanta: 420, distribucion: 478 },
];

export const DETENCIONES_PATENTES = [
  { dominio: 'AS533UL', op: 'Planta Oeste', paradas: 165, tiempo: '372:57:58' },
  { dominio: 'AL357TE', op: 'Planta Norte', paradas: 163, tiempo: '352:30:36' },
  { dominio: 'AM345KE', op: 'Planta Norte', paradas: 169, tiempo: '345:18:45' },
  { dominio: 'AQ889QD', op: 'Planta Norte', paradas: 163, tiempo: '340:01:27' },
  { dominio: 'AM535LV', op: 'Planta Sur', paradas: 152, tiempo: '339:17:20' },
  { dominio: 'AA541JQ', op: 'Planta Sur', paradas: 163, tiempo: '337:43:36' },
  { dominio: 'AW715BX', op: 'Planta Norte', paradas: 157, tiempo: '336:07:34' },
  { dominio: 'AG525FX', op: 'Planta Norte', paradas: 160, tiempo: '335:16:11' },
  { dominio: 'AR985UP', op: 'Planta Norte', paradas: 159, tiempo: '331:37:22' },
];

/* ── PAGE 5: QUADMINDS ── */
export const QUADMINDS_TREND = {
  labels: ['01/09', '07/09', '13/09', '25/09', '07/10', '19/10', '31/10', '12/11', '24/11', '06/12', '18/12'],
  pct: [70, 56, 74, 62, 68, 59, 77, 63, 72, 66, 76],
  trend: [66, 66, 66, 66, 66, 66, 66, 66, 66, 66, 66],
};

export const QUADMINDS_COMBO_10D = [
  { label: '11/12', paradas: 54, pct: 64 },
  { label: '12/12', paradas: 46, pct: 55 },
  { label: '13/12', paradas: 59, pct: 83 },
  { label: '14/12', paradas: 58, pct: 65 },
  { label: '15/12', paradas: 49, pct: 61 },
  { label: '16/12', paradas: 52, pct: 67 },
  { label: '17/12', paradas: 48, pct: 69 },
  { label: '18/12', paradas: 51, pct: 64 },
  { label: '19/12', paradas: 50, pct: 62 },
  { label: '20/12', paradas: 42, pct: 67 },
];

export const QUADMINDS_SLA = [
  { label: 'En rango', pct: '64,7%', count: '3.658', value: 3658, color: APP_COLORS.emerald },
  { label: 'Pendiente', pct: '21,2%', count: '1.198', value: 1198, color: APP_COLORS.gold },
  { label: 'Fuera de rango', pct: '14,2%', count: '802', value: 802, color: APP_COLORS.terracotta },
];

export const QUADMINDS_OTD = [
  { label: 'Demorado', value: 1470, color: APP_COLORS.terracotta },
  { label: 'A tiempo', value: 2990, color: APP_COLORS.emerald },
  { label: 'Pendiente', value: 1198, color: APP_COLORS.gold },
];

export const QUADMINDS_FALLAS = [
  { label: 'Domicilio erróneo', value: 42, color: APP_COLORS.terracotta },
  { label: 'Producto dañado', value: 40, color: APP_COLORS.slate },
  { label: 'Demora en recepción', value: 38, color: APP_COLORS.slate },
  { label: 'No abre candado', value: 35, color: APP_COLORS.slate },
  { label: 'Sin energía eléctrica', value: 32, color: APP_COLORS.slate },
  { label: 'Local cerrado', value: 30, color: APP_COLORS.slate },
  { label: 'Corte de calle / acceso', value: 22, color: APP_COLORS.charcoal },
];

export const QUADMINDS_PEDIDOS = [
  { fecha: '20/12/26', cliente: 'Sucursal Núñez', estado: 'Entregado', otd: 'A tiempo', sla: 'Fuera de rango' },
  { fecha: '20/12/26', cliente: 'Local San Telmo', estado: 'Entregado', otd: 'A tiempo', sla: 'Fuera de rango' },
  { fecha: '20/12/26', cliente: 'Local Morón Centro', estado: 'Entregado', otd: 'A tiempo', sla: 'Fuera de rango' },
  { fecha: '20/12/26', cliente: 'Tienda Colegiales', estado: 'Entregado', otd: 'A tiempo', sla: 'En rango' },
  { fecha: '20/12/26', cliente: 'Tienda San Isidro', estado: 'Entregado', otd: 'A tiempo', sla: 'En rango' },
  { fecha: '20/12/26', cliente: 'Local Devoto Centro', estado: 'Entregado', otd: 'A tiempo', sla: 'En rango' },
  { fecha: '20/12/26', cliente: 'Sucursal Pilar Centro', estado: 'Pendiente', otd: 'Pendiente', sla: 'Pendiente' },
  { fecha: '20/12/26', cliente: 'Local Tigre Puerto', estado: 'Entregado', otd: 'A tiempo', sla: 'En rango' },
];

/* ── PAGE 6: COMBUSTIBLE ── */
export const COMBUSTIBLE_MENSUAL = [
  { label: '2026-08', litros: 15.8, importe: 18.6 },
  { label: '2026-09', litros: 21.6, importe: 26.2 },
  { label: '2026-10', litros: 23.8, importe: 28.9 },
  { label: '2026-11', litros: 19.2, importe: 23.4 },
  { label: '2026-12', litros: 13.4, importe: 16.0 },
];

export const COMBUSTIBLE_PLANTA = [
  { label: 'Planta Oeste', value: 33200, color: APP_COLORS.charcoal },
  { label: 'Planta Norte', value: 31800, color: APP_COLORS.gold },
  { label: 'Planta Sur', value: 28785, color: APP_COLORS.slate },
];

export interface CombustibleDominioRow {
  dominio: string;
  litros: number;
  importe: number;
  precio: number;
  km: number;
  planta: string;
}

export const INITIAL_COMBUSTIBLE_ROWS: CombustibleDominioRow[] = [
  { dominio: 'AA329SV', litros: 4617.44, importe: 5658468, precio: 1225.46, km: 72631, planta: 'Planta Sur' },
  { dominio: 'AA541JQ', litros: 2991.54, importe: 3548081, precio: 1186.04, km: -89611, planta: 'Planta Sur' },
  { dominio: 'AC537WR', litros: 3888.09, importe: 4710091, precio: 1211.42, km: -23373, planta: 'Planta Oeste' },
  { dominio: 'AE161HV', litros: 4507.14, importe: 5428837, precio: 1204.5, km: -23662, planta: 'Planta Sur' },
  { dominio: 'AG525FX', litros: 4909.44, importe: 5935301, precio: 1208.96, km: 3721, planta: 'Planta Norte' },
  { dominio: 'AL357TE', litros: 2803.15, importe: 3401828, precio: 1213.57, km: 18065, planta: 'Planta Norte' },
  { dominio: 'AM336VK', litros: 4884.57, importe: 5861292, precio: 1199.96, km: 38212, planta: 'Planta Oeste' },
  { dominio: 'AM345KE', litros: 3521.55, importe: 4231071, precio: 1201.48, km: 89722, planta: 'Planta Norte' },
  { dominio: 'AS533UL', litros: 4777.71, importe: 5761057, precio: 1205.82, km: 26486, planta: 'Planta Oeste' },
  { dominio: 'AU957NN', litros: 5056.12, importe: 6018064, precio: 1190.25, km: 143100, planta: 'Planta Oeste' },
  { dominio: 'AW715BX', litros: 5514.5, importe: 6673733, precio: 1210.22, km: -1036, planta: 'Planta Norte' },
  { dominio: 'AY825NM', litros: 5451.98, importe: 6573638, precio: 1205.73, km: 30779, planta: 'Planta Sur' },
];

/* ── PAGE 7: CITACIONES ── */
export type CitacionEstado = 'PENDIENTE' | 'EN TRÁNSITO' | 'FINALIZADO' | 'VENCIDO';

export interface CitacionRow {
  id: string;
  planta: string;
  unidad: string;
  estado: CitacionEstado;
  citacion: string;
  carga: string;
  salida: string;
  finRuta: string;
  duracion: string;
  chofer: string;
  ayudantes: string;
  obs: string;
}

export const INITIAL_CITACIONES_ROWS: CitacionRow[] = [
  { id: 'c1', planta: 'PLANTA FRIO', unidad: 'AM336VK', estado: 'VENCIDO', citacion: '01:30', carga: '01:46', salida: '02:09', finRuta: '-', duracion: '-', chofer: 'IGLESIAS', ayudantes: 'BLANDON / LESCANO', obs: '-' },
  { id: 'c2', planta: 'PLANTA OESTE', unidad: 'AN175XS', estado: 'FINALIZADO', citacion: '00:00', carga: '00:13', salida: '00:52', finRuta: '05:23', duracion: '4:31', chofer: 'ENCINAS', ayudantes: 'SALINAS / PEDRAZA', obs: 'RUTA NORTE' },
  { id: 'c3', planta: 'PLANTA OESTE', unidad: 'AC537WR', estado: 'FINALIZADO', citacion: '05:00', carga: '05:34', salida: '06:22', finRuta: '10:41', duracion: '4:19', chofer: 'PARRA', ayudantes: 'PUEBLA', obs: '-' },
  { id: 'c4', planta: 'PLANTA OESTE', unidad: 'AS533UL', estado: 'PENDIENTE', citacion: '06:45', carga: '-', salida: '-', finRuta: '-', duracion: '-', chofer: 'FLEITAS', ayudantes: 'PUEBLA', obs: '-' },
  { id: 'c5', planta: 'PLANTA OESTE', unidad: 'AT665QE', estado: 'PENDIENTE', citacion: '06:45', carga: '-', salida: '-', finRuta: '-', duracion: '-', chofer: 'PINO', ayudantes: 'SALINAS', obs: 'RUTA NORTE' },
  { id: 'c6', planta: 'PLANTA OESTE', unidad: 'AS533UL', estado: 'VENCIDO', citacion: '09:15', carga: '09:34', salida: '10:39', finRuta: '-', duracion: '-', chofer: 'GODOY', ayudantes: 'CORONEL / MEDINA', obs: 'REPROGRAMACIÓN HORARIA' },
  { id: 'c7', planta: 'PLANTA OESTE', unidad: 'AG525FX', estado: 'EN TRÁNSITO', citacion: '12:45', carga: '13:20', salida: '14:25', finRuta: '-', duracion: '-', chofer: 'CELEDON', ayudantes: 'VILLALBA / MERCADO', obs: '-' },
  { id: 'c8', planta: 'PLANTA OESTE', unidad: 'AU957NN', estado: 'FINALIZADO', citacion: '17:30', carga: '17:49', salida: '18:17', finRuta: '01:40', duracion: '7:23', chofer: 'BERMUDEZ', ayudantes: 'ENCINAS', obs: 'REFUERZO MATINAL' },
  { id: 'c9', planta: 'PNO', unidad: 'AP954FQ', estado: 'FINALIZADO', citacion: '04:00', carga: '04:37', salida: '05:39', finRuta: '13:26', duracion: '7:47', chofer: 'CELEDON', ayudantes: 'ROA / CALDERON', obs: 'SEGUNDA VUELTA' },
  { id: 'c10', planta: 'PNO', unidad: 'AR719UV', estado: 'VENCIDO', citacion: '04:15', carga: '04:31', salida: '05:13', finRuta: '-', duracion: '-', chofer: 'PINO', ayudantes: 'OROZCO / RIVERA', obs: '-' },
  { id: 'c11', planta: 'PNO', unidad: 'AW715BX', estado: 'EN TRÁNSITO', citacion: '06:45', carga: '07:21', salida: '07:54', finRuta: '-', duracion: '-', chofer: 'TAPIA', ayudantes: 'SUAREZ', obs: 'RUTA NORTE' },
  { id: 'c12', planta: 'PNO', unidad: 'AM345KE', estado: 'PENDIENTE', citacion: '21:00', carga: '-', salida: '-', finRuta: '-', duracion: '-', chofer: 'GODOY', ayudantes: 'IGLESIAS / RIVERA', obs: 'ABASTECIMIENTO GENERAL' },
  { id: 'c13', planta: 'PSU', unidad: 'AA329SV', estado: 'FINALIZADO', citacion: '04:00', carga: '04:21', salida: '05:02', finRuta: '10:13', duracion: '5:11', chofer: 'TAPIA', ayudantes: 'COLMAN', obs: 'INTERPLANTA' },
  { id: 'c14', planta: 'PSU', unidad: 'AA541JQ', estado: 'VENCIDO', citacion: '07:15', carga: '07:39', salida: '08:20', finRuta: '-', duracion: '-', chofer: 'OVIEDO', ayudantes: 'CAMARGO / LESCANO', obs: '-' },
  { id: 'c15', planta: 'PSU', unidad: 'AY411LW', estado: 'EN TRÁNSITO', citacion: '09:45', carga: '10:07', salida: '10:28', finRuta: '-', duracion: '-', chofer: 'SANTOS', ayudantes: 'QUINTEROS / PEDRAZA', obs: 'ABASTECIMIENTO GENERAL' },
];

/* ── PAGE 8: LIQUIDACIÓN ── */
export interface LiquidacionRow {
  legajo: string;
  nombre: string;
  ingreso: string;
  categoria: string;
  logistica: string;
  turno: 'TD' | 'TN';
  he50: number;
  he100: number;
  cumple: number;
  feriado: number;
  ausencia: number;
  viaje: number;
}

export const INITIAL_LIQUIDACION_ROWS: LiquidacionRow[] = [
  { legajo: '48900096', nombre: 'ALTAMIRANO, HUGO', ingreso: '20/12/2024', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA OESTE', turno: 'TD', he50: 12, he100: 2, cumple: 0, feriado: 1, ausencia: 0, viaje: 1 },
  { legajo: '41431970', nombre: 'ANDRADE, OMAR', ingreso: '26/08/2026', categoria: 'CHOFER A PRUEBA', logistica: 'PLANTA OESTE', turno: 'TD', he50: 37, he100: 0, cumple: 0, feriado: 0, ausencia: 1, viaje: 2 },
  { legajo: '33542665', nombre: 'ARCE, MANUEL', ingreso: '08/08/2023', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA NORTE', turno: 'TN', he50: 10, he100: 11, cumple: 0, feriado: 1, ausencia: 0, viaje: 0 },
  { legajo: '46505860', nombre: 'ARRIETA, BRUNO', ingreso: '06/09/2025', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA NORTE', turno: 'TN', he50: 24, he100: 0, cumple: 0, feriado: 0, ausencia: 2, viaje: 0 },
  { legajo: '48556615', nombre: 'BERMUDEZ, MARIA', ingreso: '19/07/2021', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA SUR', turno: 'TN', he50: 37, he100: 0, cumple: 0, feriado: 0, ausencia: 0, viaje: 1 },
  { legajo: '47339109', nombre: 'BERMUDEZ, RAUL', ingreso: '04/03/2023', categoria: 'CHOFER', logistica: 'PLANTA NORTE', turno: 'TN', he50: 9, he100: 13, cumple: 0, feriado: 0, ausencia: 0, viaje: 3 },
  { legajo: '34709360', nombre: 'BLANDON, RAUL', ingreso: '10/03/2023', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA SUR', turno: 'TN', he50: 36, he100: 0, cumple: 0, feriado: 1, ausencia: 0, viaje: 0 },
  { legajo: '44085274', nombre: 'BUSTOS, LEONARDO', ingreso: '29/07/2024', categoria: 'AYUDANTE DE CHOFER A PRUEBA', logistica: 'PLANTA SUR', turno: 'TN', he50: 35, he100: 0, cumple: 1, feriado: 1, ausencia: 0, viaje: 0 },
  { legajo: '41862413', nombre: 'BORDON, MANUEL', ingreso: '22/07/2026', categoria: 'AYUDANTE DE CHOFER A PRUEBA', logistica: 'PLANTA NORTE', turno: 'TD', he50: 0, he100: 0, cumple: 0, feriado: 1, ausencia: 3, viaje: 0 },
  { legajo: '47878031', nombre: 'CALDERON, HECTOR', ingreso: '03/09/2026', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA SUR', turno: 'TD', he50: 31, he100: 0, cumple: 0, feriado: 1, ausencia: 1, viaje: 0 },
  { legajo: '47197036', nombre: 'CAMACHO, MIGUEL', ingreso: '30/04/2023', categoria: 'CHOFER', logistica: 'PLANTA OESTE', turno: 'TD', he50: 5, he100: 0, cumple: 0, feriado: 1, ausencia: 0, viaje: 2 },
  { legajo: '42073515', nombre: 'CAMACHO, RAFAEL', ingreso: '30/03/2025', categoria: 'AYUDANTE DE CHOFER', logistica: 'PLANTA SUR', turno: 'TD', he50: 35, he100: 10, cumple: 0, feriado: 0, ausencia: 0, viaje: 1 },
];

/* ── PAGE 9: GASTOS DE UNIDADES ── */
export const GASTOS_SEMANAL = [
  { label: '10 ago', mo: 0.4, rep: 0.5, sin: 0.31, total: 1.21 },
  { label: '24 ago', mo: 2.1, rep: 4.5, sin: 2.47, total: 9.07 },
  { label: '7 sep', mo: 1.3, rep: 3.1, sin: 1.2, total: 5.6 },
  { label: '21 sep', mo: 1.9, rep: 4.4, sin: 2.1, total: 8.4 },
  { label: '5 oct', mo: 2.2, rep: 6.8, sin: 4.12, total: 13.12 },
  { label: '19 oct', mo: 3.1, rep: 7.4, sin: 4.88, total: 15.38 },
  { label: '2 nov', mo: 1.8, rep: 4.1, sin: 2.2, total: 8.1 },
  { label: '16 nov', mo: 2.4, rep: 6.9, sin: 5.26, total: 14.56 },
  { label: '30 nov', mo: 1.6, rep: 3.9, sin: 2.66, total: 8.16 },
  { label: '14 dic', mo: 1.4, rep: 3.4, sin: 2.0, total: 6.8 },
];

export const GASTOS_MENSUAL_COMP = [
  { label: 'Ago 2026', mo: 8.2, rep: 5.3, sin: 3.68, total: 17.18, trab: 19 },
  { label: 'Sep 2026', mo: 8.5, rep: 19.7, sin: 10.44, total: 38.64, trab: 41 },
  { label: 'Oct 2026', mo: 8.9, rep: 20.5, sin: 9.31, total: 38.71, trab: 43 },
  { label: 'Nov 2026', mo: 5.9, rep: 13.6, sin: 13.64, total: 33.14, trab: 36 },
  { label: 'Dic 2026', mo: 4.4, rep: 10.8, sin: 10.45, total: 25.65, trab: 26 },
];

export const GASTOS_POR_UNIDAD = [
  { label: 'AM 345 KE', mo: 3.1, rep: 6.5, sin: 4.11, total: 13.71, pct: '8,9%' },
  { label: 'VARIOS', mo: 1.4, rep: 5.2, sin: 6.48, total: 13.08, pct: '8,5%' },
  { label: 'AM 336 VK', mo: 2.6, rep: 5.4, sin: 3.11, total: 11.11, pct: '7,2%' },
  { label: 'AN 175 XS', mo: 2.2, rep: 4.9, sin: 2.71, total: 9.81, pct: '6,4%' },
  { label: 'AU 957 NN', mo: 1.7, rep: 3.9, sin: 2.14, total: 7.74, pct: '5,0%' },
  { label: 'AC 537 WR', mo: 1.8, rep: 3.7, sin: 2.13, total: 7.63, pct: '5,0%' },
  { label: 'AR 985 UP', mo: 1.6, rep: 3.4, sin: 2.17, total: 7.17, pct: '4,7%' },
  { label: 'AE 161 HV', mo: 1.5, rep: 3.5, sin: 2.0, total: 7.0, pct: '4,6%' },
  { label: 'AW 715 BX', mo: 1.6, rep: 3.1, sin: 2.13, total: 6.83, pct: '4,5%' },
  { label: 'AQ 105 WQ', mo: 1.3, rep: 3.0, sin: 2.11, total: 6.41, pct: '4,2%' },
  { label: 'AA 541 JQ', mo: 1.4, rep: 2.8, sin: 1.94, total: 6.14, pct: '4,0%' },
  { label: 'AL 357 TE', mo: 1.2, rep: 2.9, sin: 1.81, total: 5.91, pct: '3,9%' },
];

export const GASTOS_TIPO_TRABAJO = [
  { label: 'Cristales y Espejos', total: '$ 15,91 M', share: '10,4%', trab: 15, prom: '$ 1,06 M', mo: 28, rep: 45, sin: 27 },
  { label: 'Service y Mantenimiento', total: '$ 15,53 M', share: '10,1%', trab: 14, prom: '$ 1,11 M', mo: 22, rep: 48, sin: 30 },
  { label: 'Verificación Técnica', total: '$ 13,23 M', share: '8,6%', trab: 13, prom: '$ 1,02 M', mo: 19, rep: 49, sin: 32 },
  { label: 'Neumáticos', total: '$ 12,84 M', share: '8,4%', trab: 14, prom: '$ 917,2 mil', mo: 14, rep: 54, sin: 32 },
  { label: 'Suspensión y Frenos', total: '$ 12,58 M', share: '8,2%', trab: 15, prom: '$ 838,9 mil', mo: 24, rep: 44, sin: 32 },
  { label: 'Carrocería y Cabina', total: '$ 12,49 M', share: '8,1%', trab: 14, prom: '$ 892,4 mil', mo: 20, rep: 46, sin: 34 },
];

export const GASTOS_PROVEEDORES = [
  { name: 'SERVICIOS HIDRAULICOS RIO', trab: 15, mo: '$ 3,12 M', rep: '$ 7,83 M', sin: '$ 3,86 M', total: '$ 14,81 M' },
  { name: 'TECNICA DIESEL INTEGRAL', trab: 15, mo: '$ 3,12 M', rep: '$ 7,02 M', sin: '$ 4,12 M', total: '$ 14,26 M' },
  { name: 'NEUMATICOS PAMPA SA', trab: 12, mo: '$ 3,38 M', rep: '$ 8,57 M', sin: '$ 2,3 M', total: '$ 14,25 M' },
  { name: 'FRENOS Y TREN DELANTERO', trab: 16, mo: '$ 3,22 M', rep: '$ 5,94 M', sin: '$ 4,42 M', total: '$ 13,58 M' },
  { name: 'ELASTICOS DEL VALLE', trab: 12, mo: '$ 2,26 M', rep: '$ 6,35 M', sin: '$ 3,97 M', total: '$ 12,58 M' },
  { name: 'REPUESTOS DEL SUR SA', trab: 13, mo: '$ 2,87 M', rep: '$ 4,01 M', sin: '$ 3,72 M', total: '$ 10,60 M' },
  { name: 'TERMOFRIO INTEGRAL', trab: 9, mo: '$ 2,66 M', rep: '$ 7,05 M', sin: '$ 576,2 mil', total: '$ 10,29 M' },
];

/* ── PAGES 10-13: DISTRIBUCIÓN DE MÓDULOS ── */
export const DIST_RANKING_CONCEPTOS = [
  { label: 'SUELDO', value: 696.87, color: APP_COLORS.charcoal },
  { label: 'COMBUSTIBLE', value: 343.06, color: APP_COLORS.gold },
  { label: 'FLETE Y TRASLADO', value: 330.55, color: APP_COLORS.charcoal },
  { label: 'APORTES Y CONTRIB.', value: 248.64, color: APP_COLORS.slateLight },
  { label: 'MANT. RODADO', value: 197.0, color: APP_COLORS.slateLight },
  { label: 'DEPOSITO', value: 177.45, color: APP_COLORS.slateLight },
  { label: 'HS EXTRAS', value: 111.04, color: APP_COLORS.slateMuted },
  { label: 'PEAJE', value: 70.3, color: APP_COLORS.slateMuted },
  { label: 'SEGUROS', value: 60.69, color: APP_COLORS.slateMuted },
  { label: 'Otros', value: 218.63, color: APP_COLORS.gold },
];

export const DIST_EVOLUCION_MENSUAL = [
  { label: 'ene 2026', personal: 82, variable: 79, fijo: 15, otros: 1.5, cmv: 10.9, total: 187.35 },
  { label: 'feb 2026', personal: 95, variable: 72, fijo: 15, otros: 1.7, cmv: 12.6, total: 197.06 },
  { label: 'mar 2026', personal: 89, variable: 80, fijo: 17, otros: 1.5, cmv: 18.3, total: 205.69 },
  { label: 'abr 2026', personal: 89, variable: 82, fijo: 16, otros: 1.9, cmv: 18.3, total: 208.12 },
  { label: 'may 2026', personal: 98, variable: 79, fijo: 18, otros: 1.6, cmv: 16.0, total: 211.68 },
  { label: 'jun 2026', personal: 124, variable: 81, fijo: 18, otros: 2.0, cmv: 17.0, total: 242.03 },
  { label: 'jul 2026', personal: 102, variable: 86, fijo: 18, otros: 1.9, cmv: 17.0, total: 224.91 },
  { label: 'ago 2026', personal: 104, variable: 99, fijo: 19, otros: 2.1, cmv: 17.2, total: 241.32 },
  { label: 'sep 2026', personal: 114, variable: 95, fijo: 19, otros: 2.0, cmv: 17.3, total: 247.31 },
  { label: 'oct 2026', personal: 114, variable: 95, fijo: 19, otros: 2.0, cmv: 17.4, total: 247.36 },
  { label: 'nov 2026', personal: 114, variable: 89, fijo: 19, otros: 2.0, cmv: 17.4, total: 241.39 },
];

export interface PivotGroup {
  id: string;
  label: string;
  months: [number, number, number, number, number];
  children: { label: string; months: [number, number, number, number, number] }[];
}

export const DIST_GASTOS_PIVOT: PivotGroup[] = [
  {
    id: 'cmv',
    label: 'CMV',
    months: [10962240, 12649600, 18339040, 18295200, 15964000],
    children: [
      { label: 'MATERIA PRIMA · DEPÓSITO', months: [10962240, 12649600, 18339040, 18295200, 15964000] },
    ],
  },
  {
    id: 'fijo',
    label: 'GASTO FIJO',
    months: [14719840, 15251840, 16895280, 16303360, 17936400],
    children: [
      { label: 'ALQUILER', months: [2960000, 3240000, 3160000, 3090000, 3600000] },
      { label: 'HONORARIOS PROFESIONALES', months: [1400000, 1730000, 1300000, 1320000, 1470000] },
      { label: 'IMPUESTOS / PATENTE VEHÍCULO', months: [1933440, 2067360, 2810880, 2237760, 3224000] },
      { label: 'SERVICIOS (Seguros, Sistemas, Tel.)', months: [8426400, 8214480, 9624400, 9655600, 9642400] },
    ],
  },
  {
    id: 'variable',
    label: 'GASTO VARIABLE',
    months: [78577920, 72178240, 79758720, 82131840, 78561600],
    children: [
      { label: 'COMBUSTIBLE', months: [27843360, 25667360, 28167360, 29715840, 31210400] },
      { label: 'FLETE Y TRASLADO', months: [29822400, 23949280, 28089280, 31036320, 25240800] },
      { label: 'PEAJE', months: [5964480, 5343040, 6012160, 6078240, 5564000] },
      { label: 'MANTENIMIENTO RODADO', months: [14947680, 17218560, 17489920, 15301440, 16546400] },
    ],
  },
  {
    id: 'otros',
    label: 'OTROS GASTOS',
    months: [1480000, 1700000, 1500000, 1920000, 1600000],
    children: [
      { label: 'GASTOS GENERALES (Fumigación)', months: [390000, 300000, 300000, 550000, 510000] },
      { label: 'INDUMENTARIA Y VARIOS', months: [1090000, 1400000, 1200000, 1370000, 1090000] },
    ],
  },
  {
    id: 'personal',
    label: 'PERSONAL',
    months: [81614880, 95277920, 89196640, 89470080, 97614400],
    children: [
      { label: 'APORTES Y CONTRIBUCIONES', months: [18531840, 19606880, 17977920, 20422080, 20727200] },
      { label: 'SINDICATO (Cuota Sindical)', months: [2717760, 2869760, 4099200, 4243680, 3546400] },
      { label: 'SUELDOS + HS EXTRAS', months: [60365280, 72801280, 67119520, 64804320, 73340800] },
    ],
  },
];

export interface ViajeRow {
  id: string;
  local: string;
  fabrica: string;
  viajes: number;
  valorViaje: number;
  totalViajes: number;
  venta: number;
}

export interface ViajeRuta {
  id: string;
  title: string;
  brand: 'DELIRUTA' | 'EXTREMAS';
  valorViaje: number;
  rows: ViajeRow[];
}

export const INITIAL_VIAJE_RUTAS: ViajeRuta[] = [
  {
    id: 'r1',
    title: 'RUTA 1: PLANTA NORTE - DELIRUTA',
    brand: 'DELIRUTA',
    valorViaje: 1710614.97,
    rows: [
      { id: 'v1', local: 'ROSARIO 1', fabrica: 'Planta Norte', viajes: 12, valorViaje: 1710614.97, totalViajes: 4230319.58, venta: 42459130 },
      { id: 'v2', local: 'ROSARIO 2', fabrica: 'Planta Norte', viajes: 12, valorViaje: 1710614.97, totalViajes: 5984637.67, venta: 60066977 },
      { id: 'v3', local: 'ROSARIO 3', fabrica: 'Planta Norte', viajes: 12, valorViaje: 1710614.97, totalViajes: 3840067.09, venta: 38542220 },
      { id: 'v4', local: 'SAN NICOLAS', fabrica: 'Planta Norte', viajes: 12, valorViaje: 1710614.97, totalViajes: 6472355.29, venta: 64962131 },
    ],
  },
  {
    id: 'r2',
    title: 'RUTA 2: PLANTA NORTE - DELIRUTA',
    brand: 'DELIRUTA',
    valorViaje: 2521638.38,
    rows: [
      { id: 'v5', local: 'LEZAMA', fabrica: 'Planta Norte', viajes: 18, valorViaje: 2521638.38, totalViajes: 5386942.85, venta: 25580649 },
      { id: 'v6', local: 'MAR DEL PLATA 1', fabrica: 'Planta Norte', viajes: 18, valorViaje: 2521638.38, totalViajes: 10644218.03, venta: 50545553 },
      { id: 'v7', local: 'MAR DEL PLATA 2', fabrica: 'Planta Norte', viajes: 18, valorViaje: 2521638.38, totalViajes: 8882723.57, venta: 42180851 },
      { id: 'v8', local: 'MAR DEL PLATA 3', fabrica: 'Planta Norte', viajes: 18, valorViaje: 2521638.38, totalViajes: 7498002.69, venta: 35605309 },
      { id: 'v9', local: 'MAR DEL PLATA 4', fabrica: 'Planta Norte', viajes: 18, valorViaje: 2521638.38, totalViajes: 12977604.1, venta: 61625962 },
    ],
  },
  {
    id: 'r3',
    title: 'RUTA 3: PLANTA OESTE - EXTREMAS',
    brand: 'EXTREMAS',
    valorViaje: 821752.96,
    rows: [],
  },
];

export const IMPUTACION_ROWS = [
  { planta: 'Linea A', agosto: 0, octubre: 139648447.06 },
  { planta: 'Planta Este', agosto: 0, octubre: 3791503.18 },
  { planta: 'Planta Frío', agosto: 0, octubre: 38417743.64 },
  { planta: 'Planta Norte', agosto: 138828765.27, octubre: 135022714.64 },
  { planta: 'Planta Oeste', agosto: 0, octubre: 155147624.77 },
  { planta: 'Planta Sur', agosto: 0, octubre: 124914931.05 },
  { planta: 'Sector 1', agosto: 0, octubre: 11175368.28 },
  { planta: 'Sector 2', agosto: 0, octubre: 2888621.87 },
];

/* ── PAGE 14: MAESTRO DE PERSONAL ── */
export interface PersonalRow {
  legajo: string;
  nombre: string;
  ingreso: string;
  categoria: string;
  planta: string;
  turno: 'TD' | 'TN';
  estado: 'activo' | 'baja';
}

export const INITIAL_PERSONAL_ROWS: PersonalRow[] = [
  { legajo: '48900096', nombre: 'ALTAMIRANO, HUGO', ingreso: '20/12/2024', categoria: 'AYUDANTE DE CHOFER', planta: 'PLANTA OESTE', turno: 'TD', estado: 'activo' },
  { legajo: '41431970', nombre: 'ANDRADE, OMAR', ingreso: '26/08/2026', categoria: 'CHOFER A PRUEBA', planta: 'PLANTA OESTE', turno: 'TD', estado: 'activo' },
  { legajo: '33542665', nombre: 'ARCE, MANUEL', ingreso: '08/08/2023', categoria: 'AYUDANTE DE CHOFER', planta: 'PLANTA NORTE', turno: 'TN', estado: 'activo' },
  { legajo: '46505860', nombre: 'ARRIETA, BRUNO', ingreso: '06/09/2025', categoria: 'AYUDANTE DE CHOFER', planta: 'PLANTA NORTE', turno: 'TN', estado: 'activo' },
  { legajo: '48556615', nombre: 'BERMUDEZ, MARIA', ingreso: '19/07/2021', categoria: 'AYUDANTE DE CHOFER', planta: 'PLANTA SUR', turno: 'TN', estado: 'activo' },
  { legajo: '47339109', nombre: 'BERMUDEZ, RAUL', ingreso: '04/03/2023', categoria: 'CHOFER', planta: 'PLANTA NORTE', turno: 'TN', estado: 'activo' },
  { legajo: '34709360', nombre: 'BLANDON, RAUL', ingreso: '10/03/2023', categoria: 'AYUDANTE DE CHOFER', planta: 'PLANTA SUR', turno: 'TN', estado: 'activo' },
  { legajo: '41450978', nombre: 'CEPEDA, ROMINA', ingreso: '30/04/2021', categoria: 'GERENTE', planta: 'OFICINAS CENTRALES', turno: 'TD', estado: 'activo' },
  { legajo: '35986033', nombre: 'CHAVES, MANUEL', ingreso: '09/08/2023', categoria: 'LIDER LOGISTICA', planta: 'PLANTA NORTE', turno: 'TD', estado: 'activo' },
  { legajo: '42209952', nombre: 'GODOY, CLARA', ingreso: '06/01/2024', categoria: 'ADMINISTRATIVO/A', planta: 'OFICINAS CENTRALES', turno: 'TD', estado: 'activo' },
  { legajo: '36279552', nombre: 'GODOY, ROMINA', ingreso: '14/05/2021', categoria: 'CONTROLER LOGISTICO', planta: 'OFICINAS CENTRALES', turno: 'TD', estado: 'activo' },
  { legajo: '39112400', nombre: 'PEREYRA, LAUTARO', ingreso: '11/02/2020', categoria: 'CHOFER', planta: 'PLANTA SUR', turno: 'TN', estado: 'baja' },
];

/* ── PAGE 15: MAESTRO DE UNIDADES (exact 23 active units) ── */
export interface UnidadRow {
  patente: string;
  planta: 'PLANTA NORTE' | 'PLANTA OESTE' | 'PLANTA SUR';
  estado: 'ACTIVA' | 'BAJA';
  obs: string;
}

export const INITIAL_UNIDADES_ROWS: UnidadRow[] = [
  { patente: 'AG525FX', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AL357TE', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AM345KE', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AP954FQ', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AQ889QD', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AR719UV', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AR985UP', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AW715BX', planta: 'PLANTA NORTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AC537WR', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AM336VK', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AN175XS', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: 'UNIDAD REFRIGERADA' },
  { patente: 'AQ105WQ', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AS533UL', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AT540VR', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AT665QE', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AU957NN', planta: 'PLANTA OESTE', estado: 'ACTIVA', obs: '-' },
  { patente: 'AA329SV', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AA541JQ', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AE161HV', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AM535LV', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AY251RV', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AY411LW', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: '-' },
  { patente: 'AY825NM', planta: 'PLANTA SUR', estado: 'ACTIVA', obs: 'UNIDAD REFRIGERADA' },
];

export function formatARS(val: number, decimals = 2): string {
  return `$ ${val.toLocaleString('es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}
