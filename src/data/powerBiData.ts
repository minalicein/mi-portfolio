export type PowerBiViewId = 'siniestros' | 'multas';

export interface BarDatum {
  label: string;
  value: number;
  highlight?: boolean;
  quarter?: 'Q1' | 'Q2';
}

// --- SINIESTROS (74 Totales) ---
export const SINIESTROS_MES: BarDatum[] = [
  { label: 'enero', value: 11, quarter: 'Q1' },
  { label: 'febrero', value: 10, quarter: 'Q1' },
  { label: 'marzo', value: 19, highlight: true, quarter: 'Q1' },
  { label: 'abril', value: 15, quarter: 'Q2' },
  { label: 'mayo', value: 9, quarter: 'Q2' },
  { label: 'junio', value: 10, quarter: 'Q2' },
];

export const SINIESTROS_HORA: BarDatum[] = [
  { label: '5', value: 2 },
  { label: '7', value: 6 },
  { label: '8', value: 9 },
  { label: '9', value: 15, highlight: true },
  { label: '10', value: 14, highlight: true },
  { label: '11', value: 9 },
  { label: '12', value: 6 },
  { label: '13', value: 2 },
  { label: '16', value: 2 },
  { label: '17', value: 3 },
];

export const SINIESTROS_TIPO: BarDatum[] = [
  { label: 'Choque (Resp. Empresa)', value: 38, highlight: true },
  { label: 'Choque (Resp. Tercero)', value: 20 },
  { label: 'Dañoso', value: 11 },
  { label: 'Dañoso Vial', value: 3 },
];

export const SINIESTROS_SITUACION: BarDatum[] = [
  { label: 'Estacionamiento / Salida', value: 32, highlight: true },
  { label: 'Cálculo Espacio (media/alta vel.)', value: 28, highlight: true },
  { label: 'Otro', value: 8 },
  { label: 'Giro (baja velocidad)', value: 2 },
  { label: 'No Guarda Distancia', value: 2 },
];

export const SINIESTROS_OPERADORES: BarDatum[] = [
  { label: 'Distribución', value: 24, highlight: true },
  { label: 'Neuquén C.', value: 9 },
  { label: 'Formosa C.', value: 8 },
  { label: 'LD', value: 6 },
  { label: 'Fleteros', value: 5 },
];

export const SINIESTROS_CHOFER: BarDatum[] = [
  { label: 'Rubén Darío', value: 3, highlight: true },
  { label: 'Emilio Alejandro', value: 3, highlight: true },
  { label: 'Axel Tomás', value: 2 },
  { label: 'Juan José', value: 2 },
  { label: 'Jonathan Eduardo', value: 2 },
];

// --- MULTAS (51 Totales) ---
export const MULTAS_MES: BarDatum[] = [
  { label: 'enero', value: 8, quarter: 'Q1' },
  { label: 'febrero', value: 5, quarter: 'Q1' },
  { label: 'marzo', value: 12, quarter: 'Q1' },
  { label: 'abril', value: 16, highlight: true, quarter: 'Q2' },
  { label: 'mayo', value: 5, quarter: 'Q2' },
  { label: 'junio', value: 5, quarter: 'Q2' },
];

export const MULTAS_RESOLUCION = [
  { label: 'Descontar Chofer', value: 30, pct: 63.83, color: '#8E99C7' },
  { label: 'Multa operativa', value: 17, pct: 36.17, color: '#4B3F92' },
];

export const MULTAS_HORA: BarDatum[] = [
  { label: '4', value: 1 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 12, highlight: true },
  { label: '9', value: 2 },
  { label: '10', value: 5 },
  { label: '11', value: 7 },
  { label: '12', value: 3 },
  { label: '13', value: 2 },
  { label: '14', value: 2 },
  { label: '15', value: 1 },
  { label: '16', value: 2 },
  { label: '19', value: 1 },
];

export const MULTAS_TIPO: BarDatum[] = [
  { label: 'Invadir carril / senda peatonal', value: 21, highlight: true },
  { label: 'Circular por Av. Gral. Paz', value: 11 },
  { label: 'No circular por carril derecho', value: 8 },
  { label: 'Velocidad', value: 4 },
  { label: 'Peaje', value: 2 },
  { label: 'Semáforo Rojo', value: 2 },
];

export const MULTAS_OPERACION: BarDatum[] = [
  { label: 'Distribución', value: 32, highlight: true },
  { label: 'Fleteros', value: 9 },
  { label: 'LD', value: 5 },
  { label: 'Flota Propia', value: 2 },
];

export const MULTAS_CHOFER: BarDatum[] = [
  { label: 'Hernán Federico', value: 7, highlight: true },
  { label: 'Rodolfo Pablo', value: 4 },
  { label: 'Franco', value: 4 },
  { label: 'Diego Nicolás', value: 2 },
];
