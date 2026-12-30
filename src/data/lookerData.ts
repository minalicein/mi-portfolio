export interface LookerPageMeta {
  page: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  quickRead: string;
  group: 'dashboard' | 'guia';
}

export const LOOKER_PAGES: LookerPageMeta[] = [
  {
    page: 1,
    shortLabel: 'Portada',
    title: 'Control Integral de Gestión',
    subtitle: 'Visión consolidada de productividad, servicio y estructura de costos',
    quickRead:
      'Portada ejecutiva que reúne en una sola vista los principales indicadores de RR. HH., flota, entregas, combustible y costos totales para detectar desvíos de un vistazo antes de profundizar en cada tablero.',
    group: 'dashboard',
  },
  {
    page: 2,
    shortLabel: 'Presentismo',
    title: 'Presentismo',
    subtitle: 'Monitoreo de presentismo, tardanzas, ausentismo y horas extra.',
    quickRead:
      'Analiza el comportamiento diario y semanal de la dotación operativa: ausencias justificadas o no, puntualidad de fichada, impacto de horas extra por turno y detalle individual por empleado.',
    group: 'dashboard',
  },
  {
    page: 3,
    shortLabel: 'Horas Extra',
    title: 'Horas Extra',
    subtitle: 'Desglose de horas al 50% y 100%, evolución mensual, distribución por turno y ranking de personal.',
    quickRead:
      'Controla el costo y la distribución de las horas extra al 50% (días hábiles) y al 100% (fines de semana/feriados), identificando qué categorías y qué personas concentran la mayor carga.',
    group: 'dashboard',
  },
  {
    page: 4,
    shortLabel: 'Detenciones',
    title: 'Detenciones',
    subtitle: 'Control de inactividad vehicular por día',
    quickRead:
      'Mide el tiempo en que los vehículos permanecen detenidos según telemetría Sitrack, desglosado por día, planta/ubicación, turno/local y patente individual. Incluye el selector Tiempo Dinámico.',
    group: 'dashboard',
  },
  {
    page: 5,
    shortLabel: 'Gastos Unidades',
    title: 'Gastos Unidades',
    subtitle: 'Análisis de costos, gasto por proveedor, unidad y tipo de reparación.',
    quickRead:
      'Desglosa la inversión en mantenimiento correctivo y preventivo de la flota, separando repuestos de mano de obra, e identificando las unidades y proveedores más costosos.',
    group: 'dashboard',
  },
  {
    page: 6,
    shortLabel: 'Módulos',
    title: 'Distribución de Módulos',
    subtitle: 'Estructura de gastos operativos por naturaleza, área y evolución mensual.',
    quickRead:
      'Brinda la radiografía financiera integral de la operación: peso de la masa salarial (Personal), gastos variables, gastos fijos y su apertura por concepto y zona operativa.',
    group: 'dashboard',
  },
  {
    page: 7,
    shortLabel: 'QuadMinds',
    title: 'QuadMinds',
    subtitle: 'Seguimiento de entregas a tiempo, cumplimiento de ventanas horarias y desvío de kilómetros proyectados vs. reales.',
    quickRead:
      'Monitorea la calidad de última milla y ruteo: volumen de pedidos entregados, pendientes y fallidos, cumplimiento de ventana horaria (SLA) y puntualidad de hoja de ruta (OTD).',
    group: 'dashboard',
  },
  {
    page: 8,
    shortLabel: 'Tablero Control',
    title: 'Tablero de Control',
    subtitle: 'Cruce de viajes (Citaciones vs TMS) Y SLA Ventana',
    quickRead:
      'Audita la conciliación entre lo planificado (Citaciones) y lo ejecutado/registrado en el sistema de transporte (TMS), junto con los tiempos de salida desde planta en menos de 60 minutos.',
    group: 'dashboard',
  },
  {
    page: 9,
    shortLabel: 'Combustible',
    title: 'Combustible',
    subtitle: 'Consumo, costos y SLA de viajes',
    quickRead:
      'Controla litros cargados, gasto económico total, precio promedio pagado por litro, porcentaje de tickets rendidos y rendimiento unitario por patente.',
    group: 'dashboard',
  },
  {
    page: 10,
    shortLabel: 'Guía 1/3',
    title: 'Guía y Explicación del Dashboard',
    subtitle: 'Parte 1 de 3 — Interpretación detallada de KPIs, gráficos, tablas y alertas visuales (datos anonimizados)',
    quickRead:
      'Bloque 1 de 3: Visión ejecutiva, asistencia y horas extra (Páginas 1 a 3). Todos los registros son sintéticos y anonimizados.',
    group: 'guia',
  },
  {
    page: 11,
    shortLabel: 'Guía 2/3',
    title: 'Guía y Explicación del Dashboard',
    subtitle: 'Parte 2 de 3 — Interpretación detallada de KPIs, gráficos, tablas y alertas visuales (datos anonimizados)',
    quickRead:
      'Bloque 2 de 3: Inactividad vehicular, mantenimiento y estructura de costos (Páginas 4 a 6).',
    group: 'guia',
  },
  {
    page: 12,
    shortLabel: 'Guía 3/3',
    title: 'Guía y Explicación del Dashboard',
    subtitle: 'Parte 3 de 3 — Interpretación detallada de KPIs, gráficos, tablas y alertas visuales (datos anonimizados)',
    quickRead:
      'Bloque 3 de 3: Entregas, control de despacho y combustible (Páginas 7 a 9).',
    group: 'guia',
  },
];

// --- PÁGINA 1: CONTROL INTEGRAL DE GESTIÓN ---
export const P1_HE_SERIES = {
  labels: ['10/26', '11/26', '12/26'],
  he50: [1480, 960, 990],
  he100: [185, 290, 200],
};

export const P1_PRES_SERIES = {
  labels: ['ago', 'sep', 'oct', 'nov', 'dic'],
  presentismo: [73.5, 69.8, 78.2, 81.4, 77.1],
  tardanzas: [6.8, 10.6, 14.2, 13.0, 11.4],
};

export const P1_SITRACK_SERIES = {
  labels: ['10/26', '11/26', '12/26'],
  valores: [2720, 2180, 2760],
  tendencia: [2520, 2550, 2590],
};

export const P1_QUADMINDS_COMBO = [
  { label: '08/26', paradas: 5793, aTiempo: 29.2, isMax: false },
  { label: '09/26', paradas: 8568, aTiempo: 28.4, isMax: false },
  { label: '10/26', paradas: 8792, aTiempo: 29.0, isMax: true },
  { label: '11/26', paradas: 5597, aTiempo: 32.8, isMax: false },
  { label: '12/26', paradas: 7760, aTiempo: 42.1, isMax: false },
];

export const P1_COMB_COMBO = [
  { label: '08/26', litros: 5200, importe: 14.2, isMax: false },
  { label: '09/26', litros: 13100, importe: 42.5, isMax: false },
  { label: '10/26', litros: 15200, importe: 43.1, isMax: false },
  { label: '11/26', litros: 20400, importe: 46.8, isMax: false },
  { label: '12/26', litros: 33800, importe: 77.4, isMax: true },
];

export const P1_GASTOS_SERIES = {
  labels: ['08/26', '09/26', '10/26', '11/26', '12/26'],
  total: [65.9, 44.3, 68.0, 47.8, 30.6],
  tendencia: [65.2, 58.1, 51.0, 43.9, 36.8],
};

export const P1_MODULOS_SERIES = {
  labels: ['01/26', '02/26', '03/26', '04/26', '05/26', '06/26', '07/26', '08/26', '09/26', '10/26', '11/26'],
  monto: [1211, 1238, 1451, 1592, 1504, 1319, 1509, 1309, 1304, 1230, 1354],
  tendencia: [1380, 1378, 1376, 1373, 1371, 1369, 1367, 1365, 1362, 1360, 1358],
};

// --- PÁGINA 2: PRESENTISMO ---
export const P2_AUSENTES_MOTIVO = [
  { label: 'Sin justificación', value: 1419, highlight: 'alert' as const },
  { label: 'Licencia Médica', value: 279, highlight: 'neutral' as const },
  { label: 'ART', value: 234, highlight: 'neutral' as const },
  { label: 'Suspendido', value: 83, highlight: 'neutral' as const },
];

export const P2_TENDENCIA = {
  labels: [
    '15 dic',
    '16 dic',
    '17 dic',
    '18 dic',
    '19 dic',
    '20 dic',
    '21 dic',
    '22 dic',
    '23 dic',
    '24 dic',
    '25 dic',
    '26 dic',
  ],
  presentismo: [78.4, 71.2, 70.8, 76.1, 70.2, 76.4, 77.9, 68.5, 92.1, 40.2, 48.8, 74.5],
  tardanzas: [19.4, 26.8, 35.4, 30.2, 18.6, 24.5, 28.1, 31.8, 22.4, 16.5, 21.2, 27.6],
};

export const P2_PUNTUALIDAD_DONUT = [
  { label: 'Anticipado', value: 50.1, color: '#B0863B' },
  { label: 'Tarde', value: 38.1, color: '#B42318' },
  { label: 'A tiempo', value: 11.8, color: '#166534' },
];

export const P2_AUSENCIAS_DIA = [
  { label: 'domingo', value: 242, isMax: true },
  { label: 'lunes', value: 179, isMax: false },
  { label: 'martes', value: 204, isMax: false },
  { label: 'miércoles', value: 156, isMax: false },
  { label: 'jueves', value: 161, isMax: false },
  { label: 'viernes', value: 153, isMax: false },
  { label: 'sábado', value: 160, isMax: false },
];

export const P2_HE_TURNO = [
  { label: 'Turno Mañana', value: 0.48, dark: true },
  { label: 'Turno Noche', value: 0.56, dark: false },
];

export const P2_EMPLEADOS = [
  { empleado: 'Leg. 9326 (Logística)', pres: '53,5 %', aus: 5, sede: 'Planta Norte', turno: 'Mañana' },
  { empleado: 'Leg. 3578 (Chofer)', pres: '68,0 %', aus: 5, sede: 'Planta Sur', turno: 'Mañana' },
  { empleado: 'Leg. 8980 (Operario)', pres: '76,5 %', aus: 1, sede: 'Depósito Alfa', turno: 'Noche' },
  { empleado: 'Leg. 1994 (Operario)', pres: '82,9 %', aus: 6, sede: 'Planta Oeste', turno: 'Mañana' },
  { empleado: 'Leg. 5817 (Operario)', pres: '69,0 %', aus: 2, sede: 'Planta Norte', turno: 'Noche' },
  { empleado: 'Leg. 9866 (Chofer)', pres: '73,6 %', aus: 5, sede: 'Planta Sur', turno: 'Mañana' },
  { empleado: 'Leg. 2763 (Auxiliar)', pres: '90,4 %', aus: 0, sede: 'Planta Centro', turno: 'Noche' },
  { empleado: 'Leg. 4412 (Ayudante)', pres: '88,2 %', aus: 1, sede: 'Depósito Alfa', turno: 'Mañana' },
  { empleado: 'Leg. 6109 (Chofer)', pres: '79,4 %', aus: 3, sede: 'Planta Oeste', turno: 'Noche' },
  { empleado: 'Leg. 7254 (Auxiliar)', pres: '94,1 %', aus: 0, sede: 'Planta Centro', turno: 'Mañana' },
  { empleado: 'Leg. 3810 (Operario)', pres: '81,5 %', aus: 2, sede: 'Planta Norte', turno: 'Mañana' },
  { empleado: 'Leg. 5022 (Logística)', pres: '91,2 %', aus: 1, sede: 'Planta Sur', turno: 'Noche' },
  { empleado: 'Leg. 8641 (Chofer)', pres: '74,8 %', aus: 4, sede: 'Depósito Alfa', turno: 'Mañana' },
  { empleado: 'Leg. 2918 (Auxiliar)', pres: '86,7 %', aus: 1, sede: 'Planta Oeste', turno: 'Noche' },
];

// --- PÁGINA 3: HORAS EXTRA ---
export const P3_HE_PERIODO = [
  { label: 'oct 2026', he50: 332, he100: 84, total: 416 },
  { label: 'nov 2026', he50: 522, he100: 82, total: 604 },
  { label: 'dic 2026', he50: 534, he100: 81, total: 615 },
];

export const P3_HE_CATEGORIA = [
  { label: 'Ayudante Chofer', he50: 326, he100: 59, total: 385 },
  { label: 'Chofer Inicial', he50: 322, he100: 66, total: 388 },
  { label: 'Auxiliar Depósito', he50: 260, he100: 38, total: 298 },
  { label: 'Coordinador', he50: 240, he100: 11, total: 251 },
  { label: 'Chofer Titular', he50: 188, he100: 15, total: 203 },
  { label: 'Jefe de Turno', he50: 112, he100: 9, total: 121 },
];

export const P3_TURNO_DONUT = [
  { label: 'TD', value: 52.2, color: '#123052' },
  { label: 'TN', value: 47.8, color: '#B0863B' },
];

export const P3_TOP10 = [
  { label: 'Leg. 8204 (Ayudante)', he50: 71, he100: 11 },
  { label: 'Leg. 7053 (Ayudante)', he50: 42, he100: 4 },
  { label: 'Leg. 7893 (Logística)', he50: 29, he100: 11 },
  { label: 'Leg. 2355 (Chofer)', he50: 26, he100: 7 },
  { label: 'Leg. 5674 (Chofer)', he50: 20, he100: 12 },
  { label: 'Leg. 9034 (Ayudante)', he50: 18, he100: 12 },
  { label: 'Leg. 5091 (Ayudante)', he50: 22, he100: 3 },
  { label: 'Leg. 2212 (Auxiliar)', he50: 20, he100: 4 },
  { label: 'Leg. 3865 (Auxiliar)', he50: 21, he100: 2 },
  { label: 'Leg. 9836 (Ayudante)', he50: 17, he100: 2 },
];

export const P3_RESUMEN_TABLA = [
  { cat: 'Ayudante Chofer', he50: 326, he100: 59, total: 385, pagadas: 385, banco: 0 },
  { cat: 'Chofer Inicial', he50: 322, he100: 66, total: 388, pagadas: 388, banco: 0 },
  { cat: 'Auxiliar Depósito', he50: 260, he100: 38, total: 298, pagadas: 298, banco: 0 },
  { cat: 'Coordinador', he50: 240, he100: 11, total: 251, pagadas: 251, banco: 0 },
  { cat: 'Chofer Titular', he50: 188, he100: 15, total: 203, pagadas: 203, banco: 0 },
  { cat: 'Jefe de Turno', he50: 112, he100: 9, total: 121, pagadas: 121, banco: 0 },
];

// --- PÁGINA 4: DETENCIONES ---
export const P4_DIARIO = {
  labels: [
    '01/10', '04/10', '07/10', '10/10', '13/10', '16/10', '19/10', '22/10',
    '25/10', '28/10', '31/10', '03/11', '06/11', '09/11', '12/11', '15/11',
    '18/11', '21/11', '24/11', '27/11', '30/11', '03/12', '06/12', '09/12',
    '12/12', '15/12', '18/12', '21/12',
  ],
  horas: [
    120, 245, 78, 192, 130, 88, 224, 152,
    185, 210, 42, 34, 48, 29, 196, 118,
    134, 248, 412, 145, 502, 128, 255, 190,
    458, 182, 574, 212,
  ],
  tendencia: [
    100, 104, 108, 112, 116, 120, 124, 128,
    132, 136, 140, 144, 148, 152, 156, 160,
    164, 168, 172, 176, 180, 184, 188, 192,
    196, 200, 204, 208,
  ],
};

export const P4_UBICACION = [
  { label: 'Depósito Alfa', hours: 2978.6, display: '2978:35:53', avgDisplay: '04:12:18', alert: true },
  { label: 'Centro Carga B', hours: 1880.2, display: '1880:10:57', avgDisplay: '02:58:44', alert: false },
  { label: 'Módulo Seco', hours: 1459.1, display: '1459:07:20', avgDisplay: '02:24:10', alert: false },
  { label: 'Planta Sur', hours: 1227.9, display: '1227:52:37', avgDisplay: '02:09:33', alert: false },
  { label: 'Módulo Frío', hours: 947.4, display: '947:25:17', avgDisplay: '01:51:22', alert: false },
  { label: 'Planta Norte', hours: 441.9, display: '441:54:55', avgDisplay: '01:18:45', alert: false },
  { label: 'Planta Oeste', hours: 392.6, display: '392:38:37', avgDisplay: '01:12:09', alert: false },
  { label: 'Centro Carga A', hours: 375.5, display: '375:32:53', avgDisplay: '01:08:50', alert: false },
  { label: 'Depósito Beta', hours: 251.5, display: '251:29:35', avgDisplay: '00:54:12', alert: false },
  { label: 'Planta Centro', hours: 109.4, display: '109:23:06', avgDisplay: '00:39:40', alert: false },
];

export const P4_LOCAL_TURNOS = [
  { label: 'Planta Norte', diurno: 405, nocturno: 205 },
  { label: 'Planta Centro', diurno: 495, nocturno: 408 },
  { label: 'Planta Sur', diurno: 1380, nocturno: 912 },
  { label: 'Planta Oeste', diurno: 392, nocturno: 294 },
  { label: 'Depósito Alfa', diurno: 328, nocturno: 176 },
  { label: 'Depósito Beta', diurno: 468, nocturno: 442 },
  { label: 'Módulo Frío', diurno: 88, nocturno: 112 },
  { label: 'Módulo Seco', diurno: 172, nocturno: 118 },
  { label: 'Centro Carga A', diurno: 122, nocturno: 84 },
];

export const P4_PATENTES = [
  { dominio: 'PK507XW', operacion: 'Operación Gamma', total: '1098:57:50', prom: '04:38:12' },
  { dominio: 'MK277YK', operacion: 'Operación Gamma', total: '768:50:13', prom: '03:22:45' },
  { dominio: 'QJ801XY', operacion: 'Operación Gamma', total: '589:46:58', prom: '02:51:10' },
  { dominio: 'YV967VY', operacion: 'Operación Alfa', total: '514:45:58', prom: '02:34:20' },
  { dominio: 'VW656KY', operacion: 'Operación Beta', total: '473:28:17', prom: '02:18:55' },
  { dominio: 'JK893WQ', operacion: 'Operación Beta', total: '438:58:29', prom: '02:09:41' },
  { dominio: 'XM269YV', operacion: 'Operación Beta', total: '420:18:19', prom: '01:58:30' },
  { dominio: 'ZZ814JV', operacion: 'Operación Alfa', total: '388:40:52', prom: '01:47:14' },
];

// --- PÁGINA 5: GASTOS UNIDADES ---
export const P5_DIARIO = {
  labels: ['17 ago', '26 ago', '04 sep', '14 sep', '24 sep', '04 oct', '12 oct', '22 oct', '01 nov', '09 nov', '19 nov', '28 nov', '07 dic', '16 dic'],
  valores: [14.2, 1.4, 3.2, 6.4, 3.5, 1.9, 8.8, 2.4, 15.1, 4.1, 1.2, 11.4, 6.8, 14.3],
  tendencia: [3.6, 3.65, 3.7, 3.75, 3.8, 3.85, 3.9, 3.95, 4.0, 4.05, 4.1, 4.15, 4.2, 4.25],
};

export const P5_MENSUAL = [
  { label: 'octubre', mo: 34.2, rep: 33.8, total: '$ 68,0 M' },
  { label: 'agosto', mo: 30.8, rep: 35.1, total: '$ 65,9 M' },
  { label: 'noviembre', mo: 30.1, rep: 17.7, total: '$ 47,8 M' },
  { label: 'septiembre', mo: 20.4, rep: 23.9, total: '$ 44,3 M' },
  { label: 'diciembre', mo: 15.6, rep: 15.0, total: '$ 30,6 M' },
];

export const P5_UNIDADES = [
  { label: 'PP 754 ZY', value: 13.6, display: '$ 13,6 M', alert: true },
  { label: 'MY 159 XX', value: 7.9, display: '$ 7,9 M', alert: false },
  { label: 'YQ 492 JZ', value: 7.8, display: '$ 7,8 M', alert: false },
  { label: 'JV 562 PY', value: 6.4, display: '$ 6,4 M', alert: false },
  { label: 'VP 555 PV', value: 5.9, display: '$ 5,9 M', alert: false },
  { label: 'QY 547 PV', value: 5.2, display: '$ 5,2 M', alert: false },
  { label: 'YJ 361 YZ', value: 4.8, display: '$ 4,8 M', alert: false },
  { label: 'QX 381 QK', value: 4.4, display: '$ 4,4 M', alert: false },
  { label: 'MP 706 YQ', value: 4.0, display: '$ 4,0 M', alert: false },
  { label: 'VZ 880 ZJ', value: 3.8, display: '$ 3,8 M', alert: false },
  { label: 'YX 561 MY', value: 3.6, display: '$ 3,6 M', alert: false },
  { label: 'MZ 863 PW', value: 3.5, display: '$ 3,5 M', alert: false },
];

export const P5_PROVEEDORES = [
  { proveedor: 'Carrocerías Norte O', repuesto: '$ 26,83 M', mo: '$ 23,77 M', total: '$ 50,60 M' },
  { proveedor: 'Tornería Precisión P', repuesto: '$ 20,87 M', mo: '$ 15,18 M', total: '$ 36,05 M' },
  { proveedor: 'Inyección Diesel M', repuesto: '$ 16,65 M', mo: '$ 17,21 M', total: '$ 33,86 M' },
  { proveedor: 'Servicios Flota C', repuesto: '$ 13,18 M', mo: '$ 11,80 M', total: '$ 24,98 M' },
  { proveedor: 'Baterías Industriales K', repuesto: '$ 11,81 M', mo: '$ 12,44 M', total: '$ 24,25 M' },
];

export const P5_TRABAJOS = [
  { tipo: 'Electricidad y Luces', total: '$ 50,96 M', intervenciones: 53 },
  { tipo: 'Equipo Hidráulico', total: '$ 28,44 M', intervenciones: 46 },
  { tipo: 'Mecánica General', total: '$ 27,28 M', intervenciones: 11 },
  { tipo: 'Suspensión y Frenos', total: '$ 26,25 M', intervenciones: 24 },
  { tipo: 'Service Preventivo', total: '$ 18,54 M', intervenciones: 26 },
];

// --- PÁGINA 6: DISTRIBUCIÓN DE MÓDULOS ---
export const P6_CONCEPTOS = [
  { label: 'SUELDO', value: 5712.49, display: '$ 5.712,49 M', dark: true },
  { label: 'APORTES Y CONTRIB.', value: 1585.61, display: '$ 1.585,61 M', dark: false },
  { label: 'COMBUSTIBLE', value: 1357.49, display: '$ 1.357,49 M', dark: false },
  { label: 'MANTENIMIENTO FLOTA', value: 1321.64, display: '$ 1.321,64 M', dark: false },
  { label: 'FLETE Y TRASLADO', value: 1406.10, display: '$ 1.406,10 M', dark: false },
  { label: 'BIENES DE USO', value: 877.17, display: '$ 877,17 M', dark: false },
  { label: 'SEGURIDAD VEHICULAR', value: 412.70, display: '$ 412,70 M', dark: false },
  { label: 'HORAS EXTRAS', value: 336.27, display: '$ 336,27 M', dark: false },
  { label: 'SINDICATO', value: 291.53, display: '$ 291,53 M', dark: false },
  { label: 'Otros Conceptos', value: 1719.81, display: '$ 1.719,81 M', dark: false },
];

export const P6_TIPO_GASTO_STACK = [
  { label: 'ene', personal: 610, variable: 420, fijo: 38, otros: 112, cmv: 31, total: '1.211 M' },
  { label: 'feb', personal: 642, variable: 415, fijo: 41, otros: 108, cmv: 32, total: '1.238 M' },
  { label: 'mar', personal: 688, variable: 512, fijo: 48, otros: 145, cmv: 58, total: '1.451 M' },
  { label: 'abr', personal: 794, variable: 538, fijo: 52, otros: 148, cmv: 60, total: '1.592 M' },
  { label: 'may', personal: 842, variable: 480, fijo: 44, otros: 102, cmv: 36, total: '1.504 M' },
  { label: 'jun', personal: 760, variable: 392, fijo: 42, otros: 94, cmv: 31, total: '1.319 M' },
  { label: 'jul', personal: 635, variable: 590, fijo: 49, otros: 162, cmv: 73, total: '1.509 M' },
  { label: 'ago', personal: 602, variable: 496, fijo: 46, otros: 118, cmv: 47, total: '1.309 M' },
  { label: 'sept', personal: 628, variable: 474, fijo: 45, otros: 114, cmv: 43, total: '1.304 M' },
  { label: 'oct', personal: 564, variable: 482, fijo: 42, otros: 105, cmv: 37, total: '1.230 M' },
];

export const P6_POR_AREA = {
  labels: ['01-26', '02-26', '03-26', '04-26', '05-26', '06-26', '07-26', '08-26', '09-26', '10-26', '11-26'],
  zonaA: [104, 130, 48, 139, 108, 92, 88, 110, 112, 62, 86],
  zonaB: [112, 74, 96, 22, 18, 46, 12, 16, 14, 18, 32],
  zonaC: [32, 54, 58, 48, 44, 12, 72, 26, 44, 48, 58],
  zonaD: [24, 38, 38, 22, 12, 28, 22, 18, 18, 38, 44],
};

// --- PÁGINA 7: QUADMINDS ---
export const P7_ENTREGAS_HIST = {
  labels: ['1/08', '10/08', '19/08', '28/08', '6/09', '15/09', '24/09', '3/10', '12/10', '21/10', '30/10', '8/11', '17/11', '26/11', '5/12', '14/12', '23/12'],
  valores: [72, 40, 56, 44, 74, 48, 60, 41, 68, 54, 74, 46, 76, 54, 72, 46, 66],
  tendencia: [52, 52.6, 53.2, 53.8, 54.4, 55, 55.6, 56.2, 56.8, 57.4, 58, 58.6, 59.2, 59.8, 60.4, 61, 61.6],
};

export const P7_PARADAS_10D = [
  { label: '19/12', paradas: 101, aTiempo: 68.4, isMax: false },
  { label: '20/12', paradas: 126, aTiempo: 16.5, isMax: false },
  { label: '21/12', paradas: 50, aTiempo: 28.2, isMax: false },
  { label: '22/12', paradas: 174, aTiempo: 18.8, isMax: false },
  { label: '23/12', paradas: 166, aTiempo: 46.2, isMax: false },
  { label: '24/12', paradas: 128, aTiempo: 56.4, isMax: false },
  { label: '25/12', paradas: 251, aTiempo: 72.1, isMax: true },
  { label: '26/12', paradas: 207, aTiempo: 52.8, isMax: false },
  { label: '27/12', paradas: 74, aTiempo: 66.5, isMax: false },
  { label: '28/12', paradas: 105, aTiempo: 14.2, isMax: false },
];

export const P7_SLA_DONUT = [
  { label: 'En rango', value: 54.8, color: '#166534' },
  { label: 'Pendiente', value: 37.0, color: '#B0863B' },
  { label: 'Fuera de rango', value: 8.2, color: '#B42318' },
];

export const P7_OTD_BARS = [
  { label: 'Demorado', value: 14047, display: '14.047', color: '#B42318' },
  { label: 'A tiempo', value: 15105, display: '15.105', color: '#166534' },
  { label: 'Pendiente', value: 6213, display: '6.213', color: '#B0863B' },
];

// --- PÁGINA 8: TABLERO DE CONTROL ---
export const P8_CITACIONES_TMS = {
  labels: ['01/08', '11/08', '21/08', '31/08', '10/09', '20/09', '30/09', '10/10', '20/10', '30/10', '09/11', '19/11', '29/11', '09/12'],
  coincidentes: [10, 8, 12, 6, 11, 5, 14, 7, 11, 13, 6, 12, 9, 13],
  citaciones: [12, 22, 16, 26, 15, 22, 26, 14, 24, 26, 16, 25, 18, 25],
  tms: [8, 24, 29, 14, 28, 12, 22, 18, 28, 22, 29, 18, 28, 22],
};

export const P8_SLA_OTD = {
  labels: ['01/08', '11/08', '21/08', '31/08', '10/09', '20/09', '30/09', '10/10', '20/10', '30/10', '09/11', '19/11', '29/11', '09/12'],
  sla: [94, 78, 92, 84, 96, 86, 94, 78, 88, 92, 74, 90, 86, 94],
  otd: [28, 56, 22, 48, 36, 52, 62, 34, 58, 42, 54, 48, 58, 18],
};

export const P8_SALIDA_SECTOR = [
  { label: 'Sector C', value: 44.37, tone: 'accent' as const },
  { label: 'Sector B', value: 42.23, tone: 'neutral' as const },
  { label: 'Sector F', value: 41.68, tone: 'neutral' as const },
  { label: 'Sector D', value: 41.34, tone: 'neutral' as const },
  { label: 'Sector E', value: 38.69, tone: 'neutral' as const },
  { label: 'Sector A', value: 31.73, tone: 'alert' as const },
];

export const P8_SALIDA_PLANTA = [
  { label: 'Planta Oeste', value: 33.73, tone: 'neutral' as const },
  { label: 'Planta Centro', value: 33.65, tone: 'neutral' as const },
  { label: 'Depósito Beta', value: 30.65, tone: 'neutral' as const },
  { label: 'Planta Norte', value: 19.96, tone: 'neutral' as const },
  { label: 'Planta Sur', value: 12.56, tone: 'alert' as const },
  { label: 'Depósito Alfa', value: 9.31, tone: 'alert' as const },
];

// --- PÁGINA 9: COMBUSTIBLE ---
export const P9_COMBO = [
  { label: '2026-08', litros: 6200, importe: 14.5, isMax: false },
  { label: '2026-09', litros: 14800, importe: 37.2, isMax: false },
  { label: '2026-10', litros: 18400, importe: 44.8, isMax: false },
  { label: '2026-11', litros: 23600, importe: 58.6, isMax: false },
  { label: '2026-12', litros: 36800, importe: 87.2, isMax: true },
];

export const P9_PLANTA_DONUT = [
  { label: 'PLANTA B', value: 35.8, color: '#123052' },
  { label: 'PLANTA C', value: 34.7, color: '#B0863B' },
  { label: 'PLANTA A', value: 29.5, color: '#64748B' },
];

export const P9_DOMINIOS = [
  { dominio: 'YQ 927 KK', litros: '1.521,27', importe: '4.940.963,26', precio: '3.247,92', kms: '49.505,3', planta: 'PLANTA A' },
  { dominio: 'WX 170 KY', litros: '5.773,29', importe: '18.412.580,60', precio: '3.189,27', kms: '634.962,6', planta: 'PLANTA B' },
  { dominio: 'MZ 863 PW', litros: '3.285,78', importe: '10.325.136,50', precio: '3.142,37', kms: '262.652,9', planta: 'PLANTA C' },
  { dominio: 'QY 547 PV', litros: '1.673,74', importe: '5.243.643,31', precio: '3.132,89', kms: '97.307,7', planta: 'PLANTA A' },
  { dominio: 'WM 358 JY', litros: '2.205,18', importe: '6.772.416,51', precio: '3.071,14', kms: '92.357,4', planta: 'PLANTA B' },
  { dominio: 'JV 562 PY', litros: '2.150,11', importe: '6.547.149,45', precio: '3.045,03', kms: '105.566,0', planta: 'PLANTA C' },
  { dominio: 'JZ 409 YP', litros: '6.107,45', importe: '18.588.146,22', precio: '3.043,52', kms: '551.831,6', planta: 'PLANTA B' },
];

// --- PÁGINAS 10–12: GUÍA Y EXPLICACIÓN ---
export interface GuideCard {
  pageTag: string;
  title: string;
  intro: string;
  kpis: string[];
  charts: { name: string; desc: string }[];
  actionTip: string;
  targetPage: number;
}

export const GUIDE_BLOCKS: Record<10 | 11 | 12, { header: string; sub: string; cards: GuideCard[] }> = {
  10: {
    header: 'Bloque 1 de 3 — Visión ejecutiva, asistencia y horas extra (Páginas 1 a 3)',
    sub: 'Explicación funcional de cada tablero, qué significan sus métricas y cómo leer las alertas visuales. Todos los registros son sintéticos y anonimizados.',
    cards: [
      {
        pageTag: 'Página 1 de 9',
        title: 'Control Integral de Gestión',
        intro: 'Portada ejecutiva que reúne en una sola vista los principales indicadores de RR. HH., flota, entregas, combustible y costos totales para detectar desvíos de un vistazo.',
        kpis: [
          'Horas extras 50% vs 100% mensuales',
          'Evolución de presentismo y tardanzas',
          'Tiempo detenido vehicular (Sitrack) y tendencia',
          'Entregas a tiempo vs paradas totales (QuadMinds)',
          'Litros consumidos vs importe total y gastos/módulos',
        ],
        charts: [
          { name: 'Horas extras al 50% y 100%', desc: 'Compara el volumen de recargos laborales normales (50%) contra feriados/descansos (100%).' },
          { name: 'Presentismo vs Tardanzas', desc: 'Evalúa estabilidad de asistencia de la dotación contra puntualidad de ingreso.' },
          { name: 'Sitrack: Tiempo Detenido', desc: 'Mide horas acumuladas de unidades detenidas con línea de tendencia lineal.' },
          { name: 'Quadminds: Entregas y Paradas', desc: 'Combina cantidad de paradas (barras) con el porcentaje efectivo a tiempo (línea ocre).' },
          { name: 'Litros vs. Importe', desc: 'Cruza volumen de combustible cargado frente al costo total para monitorear efecto precio.' },
          { name: 'Gasto Unidades y Módulos', desc: 'Contrasta mantenimiento de flota frente al costo operativo integral mensual.' },
        ],
        actionTip: 'Si el tiempo detenido y el gasto en unidades suben en simultáneo, revisá las páginas 4 (Detenciones) y 5 (Gastos Unidades) para aislar las patentes críticas.',
        targetPage: 1,
      },
      {
        pageTag: 'Página 2 de 9',
        title: 'Presentismo',
        intro: 'Analiza el comportamiento diario y semanal de la dotación operativa: ausencias justificadas o no, puntualidad de fichada, impacto de horas extra por turno y detalle individual.',
        kpis: [
          'Tasa Presentismo y Tasa Tardanzas con variación %',
          'Promedio y Total de Horas Extra',
          'Ratio de Ayudantes por Chofer',
        ],
        charts: [
          { name: 'Total Ausentes por Motivo', desc: 'Destaca en rojo las ausencias "Sin justificación" frente a licencia médica, ART y suspensiones.' },
          { name: 'Tendencia: Presentismo vs Tardanzas', desc: 'Muestra el comportamiento diario (destacando caídas esperables en feriados como 24 y 25 de dic).' },
          { name: 'Estado de Puntualidad', desc: 'Dona con proporción de ingresos Anticipado, Tarde y A tiempo.' },
          { name: 'Ausencias por Día de la Semana', desc: 'Resalta en ocre el día pico de ausentismo para reforzar turnos.' },
          { name: 'Promedio H.E por Turno', desc: 'Compara Turno Mañana vs Noche frente a la línea de referencia de 1 hora promedio.' },
          { name: 'Presentismo por Empleado', desc: 'Listado paginado para seguimiento individual y entrevistas operativas.' },
        ],
        actionTip: 'Combiná los filtros de Turno, Puesto y SEDE en el encabezado para identificar si las tardanzas se concentran en una sola planta.',
        targetPage: 2,
      },
      {
        pageTag: 'Página 3 de 9',
        title: 'Horas Extra',
        intro: 'Controla el costo y la distribución de las horas extra al 50% (días hábiles) y al 100% (fines de semana/feriados), identificando qué categorías y personas concentran la carga.',
        kpis: [
          'H.E Totales, al 50% y al 100%',
          'Costo Estimado en pesos',
          'Horas Pagadas vs Banco',
        ],
        charts: [
          { name: 'Horas Extra por Período', desc: 'Barras apiladas mensuales con etiqueta superior del total en rojo.' },
          { name: 'Horas Extra por Categoría', desc: 'Permite ver cuánto recargo recae en Ayudantes de Chofer, Choferes y Supervisión.' },
          { name: 'Distribución por Turno (TD vs TN)', desc: 'Participación porcentual entre Turno Diurno (TD) y Turno Nocturno (TN).' },
          { name: 'Top 10 Personal con Mayor Carga', desc: 'Ranking horizontal apilado para prevenir fatiga laboral y equilibrar turnos.' },
          { name: 'Resumen por Categoría', desc: 'Tabla exacta que concilia 50%, 100%, Total, Pagadas y Banco de horas.' },
        ],
        actionTip: 'Usá el filtro Logística para aislar el comportamiento de cada base y balancear la dotación antes de generar recargos al 100%.',
        targetPage: 3,
      },
    ],
  },
  11: {
    header: 'Bloque 2 de 3 — Inactividad vehicular, mantenimiento y estructura de costos (Páginas 4 a 6)',
    sub: 'Explicación funcional de cada tablero, qué significan sus métricas y cómo leer las alertas visuales.',
    cards: [
      {
        pageTag: 'Página 4 de 9',
        title: 'Detenciones',
        intro: 'Mide el tiempo en que los vehículos permanecen detenidos según telemetría Sitrack, desglosado por día, planta/ubicación, turno/local y patente individual.',
        kpis: [
          'Tiempo Detenido total acumulado (HHH:MM:SS)',
          'Selector Tiempo Dinámico: alterna entre promedio y total',
        ],
        charts: [
          { name: 'Tiempo Detenido por Día', desc: 'Evolución diaria de inactividad con línea de tendencia lineal ocre para detectar empeoramientos.' },
          { name: 'Tiempo Detenido por Ubicación', desc: 'Ranking horizontal donde la planta con más demora se marca en rojo.' },
          { name: 'Tiempo Detenido por Local', desc: 'Compara barras oscuras y ocres entre turnos/franjas dentro de cada sede.' },
          { name: 'Tiempo Detenido por Patente', desc: 'Tabla paginada ordenada de mayor a menor inactividad para detectar unidades paradas.' },
        ],
        actionTip: 'Usá Tiempo Dinámico para cambiar entre tiempo promedio (demoras recurrentes por evento) y tiempo total (impacto acumulado).',
        targetPage: 4,
      },
      {
        pageTag: 'Página 5 de 9',
        title: 'Gastos Unidades',
        intro: 'Desglosa la inversión en mantenimiento correctivo y preventivo de la flota, separando repuestos de mano de obra, e identificando unidades y proveedores más costosos.',
        kpis: [
          'Gasto Total Acumulado',
          'Gasto en Repuestos',
          'Gasto en Mano de Obra',
        ],
        charts: [
          { name: 'Evolución del Gasto Total', desc: 'Serie diaria de picos de facturación de taller con tendencia ocre.' },
          { name: 'Evolución Mensual: Repuestos vs. MO', desc: 'Barras apiladas ordenadas por magnitud para comparar meses pico.' },
          { name: 'Gasto Total por Unidad', desc: 'Ranking de dominios; la patente con mayor gasto se resalta en rojo para evaluar recambio.' },
          { name: 'Costo por Proveedor', desc: 'Concilia repuestos, mano de obra y total facturado por cada taller.' },
          { name: 'Costo por Tipo de Trabajo', desc: 'Relaciona el gasto total con la cantidad de intervenciones por especialidad.' },
        ],
        actionTip: 'Una patente que aparece arriba tanto en Gasto Total por Unidad como en Tiempo Detenido es candidata prioritaria a revisión de flota o baja.',
        targetPage: 5,
      },
      {
        pageTag: 'Página 6 de 9',
        title: 'Distribución de Módulos',
        intro: 'Brinda la radiografía financiera integral de la operación: peso de la masa salarial (Personal), gastos variables, gastos fijos y su apertura por concepto y zona operativa.',
        kpis: [
          'Gasto Total operativo',
          'Personal (Sueldos + Aportes)',
          'Gasto Fijo',
          'Gasto Variable',
        ],
        charts: [
          { name: 'Ranking de Gastos por Concepto', desc: 'Destaca SUELDO en carbón como principal componente frente a aportes, combustible y mantenimiento.' },
          { name: 'Evolución del Gasto Total', desc: 'Curva mensual suavizada con tendencia ocre entre enero y noviembre.' },
          { name: 'Evolución Mensual: Tipo de Gasto', desc: 'Barras apiladas de Personal, Variable, Fijo, Otros y CMV mes a mes.' },
          { name: 'Evolución del Gasto Total por Área', desc: 'Compara el gasto específico de Zona A, Zona B, Zona C, Zona D y Zona E.' },
        ],
        actionTip: 'Observá cómo se comporta el bloque ocre (Gasto Variable) en meses estacionales o de mayor volumen logístico.',
        targetPage: 6,
      },
    ],
  },
  12: {
    header: 'Bloque 3 de 3 — Entregas, control de despacho y combustible (Páginas 7 a 9)',
    sub: 'Explicación funcional de cada tablero, qué significan sus métricas y cómo leer las alertas visuales.',
    cards: [
      {
        pageTag: 'Página 7 de 9',
        title: 'QuadMinds',
        intro: 'Monitorea la calidad de última milla y ruteo: volumen de pedidos entregados, pendientes y fallidos, cumplimiento de ventana horaria (SLA) y puntualidad de hoja de ruta (OTD).',
        kpis: [
          'Pedidos Totales, Entregados (verde), Pendientes (ámbar) y Fallidos (rojo)',
          'Porcentaje de Entregas A Tiempo',
          'Ahorro Kms',
        ],
        charts: [
          { name: 'Entregas a Tiempo (histórico)', desc: 'Porcentaje diario desde agosto con tendencia lineal para evaluar mejora de servicio.' },
          { name: 'Entregas a Tiempo y Paradas (10 días)', desc: 'Foco operativo reciente cruzando volumen de paradas (barras) y puntualidad (línea).' },
          { name: 'Cumplimiento de Ventana Horaria (SLA)', desc: 'Dona semántica: En rango, Pendiente y Fuera de rango.' },
          { name: 'Puntualidad de Hoja de Ruta (OTD)', desc: 'Distribución absoluta entre viajes Demorado, A tiempo y Pendiente.' },
        ],
        actionTip: 'Cuando Ahorro Kms es negativo y OTD demorado crece, revisá desvíos de ruta o demoras en las primeras paradas de cada recorrido.',
        targetPage: 7,
      },
      {
        pageTag: 'Página 8 de 9',
        title: 'Tablero de Control',
        intro: 'Audita la conciliación entre lo planificado (Citaciones) y lo ejecutado/registrado en el sistema de transporte (TMS), junto con los tiempos de salida desde planta en menos de 60 minutos.',
        kpis: [
          'Citaciones totales vs viajes TMS',
          '% Coincidencia del cruce de viajes',
          '% Salida ≤ 60m y % Carga Planta',
          '% SLA Ventana promedio',
        ],
        charts: [
          { name: 'Evolución: Citaciones vs. TMS', desc: 'Superpone citaciones (ocre), TMS (carbón) y viajes coincidentes (verde).' },
          { name: 'SLA Ventana vs. OTD', desc: 'Doble eje que contrasta el cumplimiento de ventana horaria frente a entregas a tiempo.' },
          { name: 'Salida por Planta ≤ 60 min (Sector)', desc: 'Compara rapidez de despacho destacando el mejor (ocre) y el más lento (rojo).' },
          { name: 'Salida por Planta ≤ 60 min (Plantas)', desc: 'Ranking por planta física resaltando en rojo las que requieren agilizar carga.' },
        ],
        actionTip: 'Una brecha amplia entre Citaciones y Coincidencia indica diferencias de registro operativo entre programación y TMS.',
        targetPage: 8,
      },
      {
        pageTag: 'Página 9 de 9',
        title: 'Combustible',
        intro: 'Controla litros cargados, gasto económico total, precio promedio pagado por litro, porcentaje de tickets rendidos y rendimiento unitario por patente.',
        kpis: [
          'Gasto Total en millones',
          'Volumen total en Litros',
          'Precio Promedio / Litro',
          'Porcentaje de Tickets Recibidos',
        ],
        charts: [
          { name: 'Litros vs. Importe', desc: 'Combina barras de monto/km con línea ocre de volumen de litros en doble eje.' },
          { name: 'Consumo por Planta', desc: 'Dona de participación entre Planta A, Planta B y Planta C.' },
          { name: 'Detalle por Dominio', desc: 'Tabla auditable con litros, importe, precio medio/litro y kilómetros recorridos por unidad.' },
        ],
        actionTip: 'Vigilar el Precio Promedio por Litro ayuda a detectar cargas fuera de convenio o estaciones con sobreprecio.',
        targetPage: 9,
      },
    ],
  },
};
