export type CriterioSeverity = 'critical' | 'warning' | 'info';

export interface CriterioIssue {
  id: string;
  column: string;
  category: string;
  subtype?: string;
  severity: CriterioSeverity;
  severityLabel: 'Crítica' | 'Advertencia' | 'Info';
  requiresHumanReview: boolean;
  humanReason?: string;
  evidence: string;
  recommendedAction: string;
  sqlOrPandasHint: string;
  confidence: number;
  duplicateLevel?: 'exact_row' | 'key_duplicate' | 'soft_duplicate';
}

export interface CriterioColumnProfile {
  name: string;
  uniqueCount: number;
  nullCount: number;
  lenRange: string;
  note?: string;
  noteTone?: 'warn' | 'bad' | 'info';
  detail?: string;
  samples: string;
}

export const CRITERIO_DEMO_META = {
  fileName: 'criterio_demo_ingresos_retencion.csv',
  rows: 26,
  columns: 10,
  objective: 'Ingresos netos, cohortes y retención',
  healthScore: 24,
  healthLabel: 'Salud baja',
  exactDuplicates: 1,
  keyDuplicates: 1,
  softDuplicates: 1,
};

export const CRITERIO_ISSUES: CriterioIssue[] = [
  {
    id: 'DQ-004',
    column: 'order_date',
    category: 'Formato',
    severity: 'critical',
    severityLabel: 'Crítica',
    requiresHumanReview: true,
    humanReason:
      'Confirmar convención regional (DD/MM vs MM/DD) y fecha real de registros inválidos antes de armar cohortes.',
    evidence:
      'Formatos: ISO 9, barra 16, guión 1. Acotadas por día > 12: 5 DMY y 1 MDY. Ambiguas (ambos ≤ 12): 10. Inválidas: 29/02/2025.',
    recommendedAction:
      'Estandarizar a ISO-8601 (YYYY-MM-DD) recién tras confirmar el locale de origen; convertir fechas ≤ 12 sin validar distorsiona cohortes y retención mensual.',
    sqlOrPandasHint:
      'pd.to_datetime(df["order_date"], errors="coerce", format="mixed", dayfirst=True)',
    confidence: 58,
  },
  {
    id: 'DQ-001',
    column: 'order_id',
    category: 'Duplicados',
    subtype: 'Fila exacta',
    severity: 'critical',
    severityLabel: 'Crítica',
    requiresHumanReview: false,
    duplicateLevel: 'exact_row',
    evidence:
      '1 fila(s) 100% idénticas en todas sus columnas (incluidos espacios y mayúsculas).',
    recommendedAction:
      'Eliminar copias idénticas en staging antes de calcular ingresos o conteo de pedidos para evitar doble contabilización.',
    sqlOrPandasHint:
      'df = df.drop_duplicates(keep="first") # exact_row en staging',
    confidence: 98,
  },
  {
    id: 'DQ-010',
    column: 'currency',
    category: 'Faltantes',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Confirmar la moneda contable aplicable a cada fila vacía antes de consolidar ingresos.',
    evidence: '3 de 26 filas sin dato válido. Tokens literales: <vacio>.',
    recommendedAction:
      'No imputar una moneda por defecto: mezclar monedas al sumar ingresos distorsiona el revenue neto.',
    sqlOrPandasHint:
      'UPDATE tabla SET "currency" = NULL WHERE LOWER(TRIM("currency")) IN (\'\', \'<vacio>\');',
    confidence: 55,
  },
  {
    id: 'DQ-009',
    column: 'total_amount',
    category: 'Valor extremo',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Confirmar con Comercial si representan operaciones mayoristas reales antes de excluirlos de promedios.',
    evidence:
      '4 valor(es) extremos plausibles (> 146.600): ORD-2006=1.850.000, ORD-2010=1.120.000, ORD-2015=420.000.',
    recommendedAction:
      'No eliminar ni marcar como error crítico: pueden ser compras mayoristas o picos estacionales reales. Segmentar canal B2B al medir ticket promedio.',
    sqlOrPandasHint:
      'SELECT * FROM stg_orders WHERE total_amount > 146600 ORDER BY total_amount DESC;',
    confidence: 61,
  },
  {
    id: 'DQ-002',
    column: 'order_id',
    category: 'Duplicados',
    subtype: 'Por clave',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Validar si la segunda fila corresponde a una re-exportación corregida o a un pedido distinto.',
    evidence:
      '1 clave(s) repetidas (ORD-2014) con diferencias en payment_status y total_amount.',
    recommendedAction:
      'Definir regla de supervivencia por timestamp o estado final antes de deduplicar por order_id.',
    sqlOrPandasHint:
      'SELECT order_id, COUNT(*) FROM stg_orders GROUP BY order_id HAVING COUNT(*) > 1;',
    confidence: 74,
    duplicateLevel: 'key_duplicate',
  },
  {
    id: 'DQ-003',
    column: 'customer_email',
    category: 'Duplicados',
    subtype: 'Suave',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Confirmar posible doble carga con distinto ID pero similitud en cliente, correo y monto.',
    evidence:
      '1 par(es) similares detectados tras normalizar tildes, espacios y mayúsculas en cliente/email.',
    recommendedAction:
      'Revisar manualmente el par candidato antes de unificar registros en métricas de retención.',
    sqlOrPandasHint:
      "df.assign(email_norm=df['customer_email'].str.strip().str.lower())",
    confidence: 68,
    duplicateLevel: 'soft_duplicate',
  },
  {
    id: 'DQ-008',
    column: 'total_amount',
    category: 'Consistencia',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Separar notas de crédito o devoluciones reales de errores de tipeo antes de calcular neto.',
    evidence: 'Valores negativos observados en "total_amount": ORD-2008=-4500.',
    recommendedAction:
      'Etiquetar explícitamente el tipo de movimiento (venta vs. nota de crédito) en la tabla de hechos.',
    sqlOrPandasHint:
      "df['tipo_mov'] = df['total_amount'].apply(lambda x: 'nota_credito' if x < 0 else 'venta')",
    confidence: 64,
  },
  {
    id: 'DQ-012',
    column: 'payment_status',
    category: 'Dominio',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: true,
    humanReason:
      'Definir el mapeo oficial para estados intermedios (PENDIENTE / en_revision) en KPIs cobrados.',
    evidence:
      '6 variantes de estado observadas: Pagado, pagado, PENDIENTE, pendiente, sin dato, null.',
    recommendedAction:
      'Consolidar a un catálogo canónico de 3–4 estados en la capa semántica del tablero.',
    sqlOrPandasHint:
      'SELECT DISTINCT LOWER(TRIM(payment_status)) FROM stg_orders;',
    confidence: 70,
  },
  {
    id: 'DQ-005',
    column: 'customer_email',
    category: 'Faltantes',
    severity: 'warning',
    severityLabel: 'Advertencia',
    requiresHumanReview: false,
    evidence: '2 vacíos/nulos detectados (tokens literales: <vacio>, -).',
    recommendedAction:
      'Excluir estos registros de cruces por correo o completar desde el maestro de clientes.',
    sqlOrPandasHint:
      "df['customer_email'] = df['customer_email'].replace(['<vacio>', '-'], pd.NA)",
    confidence: 92,
  },
  {
    id: 'DQ-006',
    column: 'customer_name',
    category: 'Formato',
    severity: 'info',
    severityLabel: 'Info',
    requiresHumanReview: false,
    evidence: '1 registro con espacios iniciales/finales o múltiples espacios internos.',
    recommendedAction:
      'Aplicar TRIM y colapsado de espacios para evitar clientes duplicados en agrupaciones.',
    sqlOrPandasHint:
      "UPDATE stg_orders SET customer_name = REGEXP_REPLACE(TRIM(customer_name), '\\s+', ' ', 'g');",
    confidence: 96,
  },
  {
    id: 'DQ-007',
    column: 'branch',
    category: 'Consistencia',
    severity: 'info',
    severityLabel: 'Info',
    requiresHumanReview: false,
    evidence: 'Variantes de capitalización detectadas en sucursal (Palermo / palermo).',
    recommendedAction:
      'Normalizar etiquetas de sucursal antes de construir comparativas por sede.',
    sqlOrPandasHint:
      "df['branch'] = df['branch'].str.strip().str.title()",
    confidence: 94,
  },
  {
    id: 'DQ-011',
    column: 'currency',
    category: 'Consistencia',
    severity: 'info',
    severityLabel: 'Info',
    requiresHumanReview: false,
    evidence: 'Variantes de capitalización en "currency": ARS / ars.',
    recommendedAction:
      'Normalizar código ISO de moneda a mayúsculas para evitar categorías partidas en BI.',
    sqlOrPandasHint:
      'UPDATE stg_orders SET currency = UPPER(TRIM(currency));',
    confidence: 95,
  },
];

export const CRITERIO_COLUMN_PROFILES: CriterioColumnProfile[] = [
  {
    name: 'order_id',
    uniqueCount: 24,
    nullCount: 0,
    lenRange: 'long 8-8',
    samples: 'ORD-2001 | ORD-2002 | ORD-2003 | ORD-2004',
  },
  {
    name: 'order_date',
    uniqueCount: 23,
    nullCount: 0,
    lenRange: 'long 10-10',
    note: 'Fechas: ISO 9 · barra 16 · guión 1 · 10 ambiguas (≤12) · 1 inválidas',
    noteTone: 'warn',
    samples: '2026-01-05 | 04/03/2026 | 15/03/2026 | 29/02/2025',
  },
  {
    name: 'customer_name',
    uniqueCount: 21,
    nullCount: 0,
    lenRange: 'long 9-20',
    note: '1 con espacios',
    noteTone: 'warn',
    samples: 'Café Palermo | Bistró Norte | Panadería Sol | Panaderia Sol',
  },
  {
    name: 'customer_email',
    uniqueCount: 18,
    nullCount: 2,
    lenRange: 'long 15-28',
    detail: 'Tokens vacíos: <vacio>, -',
    samples: 'contacto@cafepalermo.com | compras@bistronorte.ar',
  },
  {
    name: 'channel',
    uniqueCount: 5,
    nullCount: 0,
    lenRange: 'long 5-9',
    samples: 'Salón | Delivery | Mostrador | Mayorista',
  },
  {
    name: 'plan_tier',
    uniqueCount: 4,
    nullCount: 0,
    lenRange: 'long 3-10',
    samples: 'Standard | Pro | B2B | Enterprise',
  },
  {
    name: 'currency',
    uniqueCount: 3,
    nullCount: 3,
    lenRange: 'long 0-3',
    note: 'Tokens vacíos: <vacio>',
    noteTone: 'bad',
    samples: 'ARS | ars | USD | <vacio>',
  },
  {
    name: 'total_amount',
    uniqueCount: 22,
    nullCount: 0,
    lenRange: 'numérico',
    note: '1 negativo · 4 extremos plausibles',
    noteTone: 'warn',
    samples: '18500 | 24300.50 | -4500 | 1850000',
  },
  {
    name: 'payment_status',
    uniqueCount: 6,
    nullCount: 1,
    lenRange: 'long 6-9',
    samples: 'Pagado | pagado | PENDIENTE | sin dato',
  },
  {
    name: 'branch',
    uniqueCount: 6,
    nullCount: 0,
    lenRange: 'long 5-12',
    samples: 'Palermo | Belgrano | Caballito | San Telmo',
  },
];

export const CRITERIO_RISKS = [
  'Riesgo de doble conteo en ingresos o pedidos si no se concilian los tres niveles de duplicación.',
  'Cohortes mensuales y retención potencialmente desplazadas por fechas ambiguas (≤ 12) o inválidas.',
  'Mezcla potencial de monedas al consolidar revenue neto sin divisa explícita.',
];

export const CRITERIO_SAMPLES = [
  {
    id: 'gastro',
    fileName: 'pedidos_gastronomia_q4.csv',
    title: 'Pedidos Gastronomía Q4',
    desc: '22 filas · Fechas ambiguas, montos sin moneda, duplicados y pedido mayorista extremo',
    objective: 'Ingresos netos, cohortes y retención',
    rows: 22,
    cols: 9,
    dups: '1 · 0 · 0',
    ragged: 1,
    csv: `order_id,order_date,customer_name,branch,channel,total_amount,payment_status,customer_email,units
ORD-1001,03/04/2026,Café Palermo,Palermo,Salón,18500,Pagado,contacto@cafepalermo.com,4
ORD-1002,04/03/2026,Bistró Norte,Belgrano,Delivery,24300.50,pagado,compras@bistronorte.ar,6
ORD-1003,2026-04-05,Panadería Sol,Caballito,Mostrador,15200.00,PENDIENTE,sin dato,3
ORD-1004,07/08/2026,Restó Sur,San Telmo,Salón,19800,Pagado,restosur@gmail.com,5
ORD-1004,07/08/2026,Restó Sur,San Telmo,Salón,19800,Pagado,restosur@gmail.com,5`,
  },
  {
    id: 'b2b',
    fileName: 'facturacion_b2b_erp.csv',
    title: 'Facturación B2B (Exportación ERP)',
    desc: '18 filas · Separadores decimales mixtos, encabezados repetidos y filas desfasadas',
    objective: 'Conciliación de revenue neto B2B',
    rows: 18,
    cols: 8,
    dups: '1 · 1 · 1',
    ragged: 2,
    csv: `invoice_id,issue_date,client,currency,net_amount,tax,status,region
FAC-9001,2026-02-14,Distribuidora Centro,ARS,420500.00,88305,Emitida,GBA
FAC-9002,14/02/2026,Logística Sur,ars,158.200,00,33222,Pagada,CABA
FAC-9003,29/02/2025,Grupo Norte,,98000,20580,PENDIENTE,Interior
FAC-9002,14/02/2026,Logística Sur,ARS,158200.00,33222,Anulada,CABA`,
  },
];

export function buildCriterioJsonOutput(): string {
  const payload = {
    dataset_summary: {
      file_name: CRITERIO_DEMO_META.fileName,
      is_sampled: false,
      estimated_rows: CRITERIO_DEMO_META.rows,
      columns_audited: CRITERIO_DEMO_META.columns,
      overall_health: 'low',
      health_score: CRITERIO_DEMO_META.healthScore,
      duplicate_breakdown: {
        exact_row_duplicates: CRITERIO_DEMO_META.exactDuplicates,
        key_duplicates: CRITERIO_DEMO_META.keyDuplicates,
        soft_duplicates: CRITERIO_DEMO_META.softDuplicates,
        kpi_label_hint: '1 exactos · 1 por clave · 1 suaves',
      },
    },
    top_decision_risks: CRITERIO_RISKS,
    issues: CRITERIO_ISSUES.map((i) => ({
      id: i.id,
      ...(i.duplicateLevel ? { duplicate_level: i.duplicateLevel } : {}),
      column: i.column,
      category: i.category,
      severity: i.severity,
      evidence: i.evidence,
      recommended_action: i.recommendedAction,
      sql_or_pandas_hint: i.sqlOrPandasHint,
      confidence: Number((i.confidence / 100).toFixed(2)),
      requires_human_review: i.requiresHumanReview,
      ...(i.humanReason ? { human_review_reason: i.humanReason } : {}),
    })),
  };
  return JSON.stringify(payload, null, 2);
}

export function buildCriterioMarkdownPlan(resolvedIds: Set<string>): string {
  const lines = [
    `# Plan de limpieza — ${CRITERIO_DEMO_META.fileName}`,
    '',
    `Objetivo: ${CRITERIO_DEMO_META.objective}`,
    `Salud: ${CRITERIO_DEMO_META.healthScore}/100 (${CRITERIO_DEMO_META.healthLabel})`,
    `Resueltos: ${resolvedIds.size}/${CRITERIO_ISSUES.length}`,
    '',
    '## Secuencia priorizada',
    ...CRITERIO_ISSUES.map(
      (i) =>
        `- [${resolvedIds.has(i.id) ? 'x' : ' '}] **${i.id}** \`${i.column}\` (${i.severityLabel}): ${i.recommendedAction}`
    ),
  ];
  return lines.join('\n');
}
