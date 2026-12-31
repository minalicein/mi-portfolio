export type PreviewTabId =
  | 'sabores'
  | 'siniestros-multas'
  | 'termoind'
  | 'eclipse'
  | 'criterio'
  | 'weblogistica';

export type SaboresSubId = 'portada' | 'presentismo' | 'detenciones' | 'gastos';
export type SmSubId = 'siniestros' | 'multas';

export interface PreviewTarget {
  tab: PreviewTabId;
  sub?: SaboresSubId | SmSubId;
}

export interface CaseStudy {
  id: string;
  kicker: string;
  title: string;
  icon: 'satellite' | 'receipt' | 'clock' | 'clipboard';
  challenge: string;
  approach: string;
  impact: string;
  technicalDetail: string;
  tools: string[];
  target: PreviewTarget;
}

export interface DashboardAsset {
  src: string;
  alt: string;
  title: string;
  caption: string;
  metrics: { label: string; value: string }[];
}

export const CONTACT_INFO = {
  name: 'Yasmin Chicoy',
  role: 'Analista de Datos · Business Intelligence & ETL',
  location: 'Villa Ballester, Buenos Aires',
  email: 'yasminchicoy@gmail.com',
  phoneDisplay: '+54 9 11 2757-9934',
  phoneShort: '11 2757-9934',
  whatsappNumber: '5491127579934',
  whatsappBaseUrl:
    'https://api.whatsapp.com/send/?phone=5491127579934&text&type=phone_number&app_absent=0',
  linkedinUrl: 'https://www.linkedin.com/in/yasmin-chicoy/',
  linkedinDisplay: 'linkedin.com/in/yasmin-chicoy',
};

export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', mobileLabel: 'Inicio' },
  { id: 'casos-de-estudio', label: 'Casos de estudio', mobileLabel: 'Casos de estudio' },
  { id: 'proyectos-interactivos', label: 'Proyectos', mobileLabel: 'Proyectos' },
  { id: 'arquitectura-stack', label: 'Arquitectura', mobileLabel: 'Arquitectura' },
  { id: 'trayectoria', label: 'Experiencia', mobileLabel: 'Experiencia' },
  { id: 'contacto', label: 'Contacto', mobileLabel: 'Contacto' },
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'caso-01',
    kicker: 'Caso 01 · Integración GPS, TMS y Data Mart',
    title: 'Telemetría, Ruteo y Tiempos de Planta',
    icon: 'satellite',
    challenge:
      'La telemetría GPS y las rutas planificadas se descargaban por separado en archivos manuales, impidiendo medir tiempos reales de carga, salidas fuera de horario y cumplimiento SLA/OTD.',
    approach:
      'Integración automatizada de ambas fuentes con la operación interna en un Data Mart unificado a nivel viaje, con normalización horaria, emparejamiento de paradas y vista dinámica Total vs. Promedio.',
    impact:
      'Eliminó descargas manuales y habilitó el seguimiento diario de estadías en planta, cumplimiento de salida en hasta 60 minutos y desvíos de ruta por sede y unidad.',
    technicalDetail:
      'Recepción en tiempo real mediante webhook HTTP POST (conversión UTC a hora Argentina, emparejamiento de paradas abiertas y geocercas de planta). Conector ETL paginado en Apps Script con descarga en lotes de 10, reintentos ante errores HTTP 429/5xx y cursor persistente para carga histórica anual. Data Mart BD_LookerStudio de 26 columnas con regla 30m + 30m = 60m, corrección de cruce de medianoche (+1440 min) y auditoría de conteo de registros contra horas-flota.',
    tools: ['Looker Studio', 'SQL / Data Mart', 'APIs REST', 'Apps Script', 'ETL'],
    target: { tab: 'sabores', sub: 'detenciones' },
  },
  {
    id: 'caso-02',
    kicker: 'Caso 02 · Finanzas Operativas y Auditoría',
    title: 'Costos de Flota y Control de Egresos',
    icon: 'receipt',
    challenge:
      'Los gastos de mantenimiento y distribución se registraban en texto libre, con patentes inconsistentes y sin separar fecha calendario de cierre contable, dificultando detectar desvíos.',
    approach:
      'Normalización automática de dominios, clasificación de egresos (nómina, mantenimiento y gasto variable), extracción de Órdenes de Pago y diseño de vistas Pareto 80/20, Treemap y dispersión.',
    impact:
      'Visibilizó los registros sin proveedor ni Orden de Pago, identificó las unidades y talleres que concentran el mayor gasto y sentó la base para medir costo por módulo entregado.',
    technicalDetail:
      'Normalización de patentes Mercosur con expresiones regulares (ARRAYFORMULA + REGEXREPLACE), separación explícita entre cierre contable y fecha operativa, extracción de IDs bancarios y Órdenes de Pago (OP) con RegEx para aislar cargas incompletas, y combinación de fuentes para KPIs de unit economics por zona.',
    tools: ['Looker Studio', 'Google Sheets', 'RegEx', 'Auditoría de datos'],
    target: { tab: 'sabores', sub: 'gastos' },
  },
  {
    id: 'caso-03',
    kicker: 'Caso 03 · People Analytics y Conciliación',
    title: 'Dotación, Presentismo y Horas Extra',
    icon: 'clock',
    challenge:
      'El presentismo se registraba en planillas mensuales que se borraban y renombraban en cada cierre, destruyendo el historial y complicando la conciliación de horas extra trabajadas vs. pagadas.',
    approach:
      'Migración hacia una base histórica plana con actualizaciones incrementales sin duplicados, unificación de categorías y tablero multioperación con indicadores de saldo en banco de horas.',
    impact:
      'Preservó la trazabilidad histórica completa, estandarizó la medición de puntualidad (incluidos turnos nocturnos) y permitió controlar el costo laboral y los desvíos desde una única vista.',
    technicalDetail:
      'Construcción de BD_Historica con lógica de upsert por clave compuesta (Fecha | Apellido | Nombre), cálculo automático de descansos 5x1, bloqueo diario programado a las 10:00 AM para resguardar los datos antes del reporte y limpieza de valores nulos y variantes de mayúsculas/minúsculas en Power Query y Apps Script.',
    tools: ['Looker Studio', 'Power Query', 'Apps Script', 'Modelado Tabular'],
    target: { tab: 'sabores', sub: 'presentismo' },
  },
  {
    id: 'caso-04',
    kicker: 'Caso 04 · Riesgo Vial, Multas y Captura Segura',
    title: 'Siniestralidad, Infracciones y Calidad en Origen',
    icon: 'clipboard',
    challenge:
      'Los reportes de siniestros llegaban en documentos sueltos propensos a errores de formato y los datos de multas no distinguían el impacto financiero entre pronto pago y monto nominal.',
    approach:
      'Estandarización de la captura mediante formularios aislados, taxonomía operativa de incidentes y tableros interactivos en Power BI para analizar recurrencia, franjas críticas y resolución económica.',
    impact:
      'Protegió la integridad de la base maestra, priorizó acciones preventivas sobre los horarios y maniobras de mayor riesgo y permitió cuantificar el ahorro potencial por pago voluntario de infracciones.',
    technicalDetail:
      'Implementación de Google Forms aislado sin exponer la base consolidada, taxonomía específica para reparto con camión (marquesinas, puntos ciegos, giro a baja velocidad) y tableros en Power BI + Excel con indicadores de resolución (descuento a chofer vs. multa operativa). Complementado con una interfaz web operativa interna para reducir errores de carga en origen.',
    tools: ['Power BI', 'Excel', 'DAX', 'Google Forms', 'Calidad de datos'],
    target: { tab: 'siniestros-multas', sub: 'siniestros' },
  },
];

export type SqlModuleId = 'envases' | 'termos';
export type SqlDomain =
  | 'Stock'
  | 'Parametros'
  | 'Pedidos'
  | 'Despachos'
  | 'Produccion'
  | 'Flota';

export interface SqlForeignKey {
  col: string;
  ref: string;
}

export interface EclipseTable {
  module: SqlModuleId;
  domain: SqlDomain;
  domainLabel: string;
  name: string;
  cols: string[];
  pk?: string;
  fks?: SqlForeignKey[];
}

export const SQL_MODULE_LABELS: Record<SqlModuleId, string> = {
  envases: 'Envases y Soplado',
  termos: 'Termos, Cocinas y Flota',
};

export const ECLIPSE_TABLES: EclipseTable[] = [
  {
    module: 'envases',
    domain: 'Stock',
    domainLabel: 'Stock',
    name: 'stock_materia_prima',
    cols: ['id VARCHAR(50)', 'tipo VARCHAR(50)', 'color VARCHAR(50)', 'cantidad FLOAT'],
  },
  {
    module: 'envases',
    domain: 'Stock',
    domainLabel: 'Stock',
    name: 'stock_preformas',
    cols: ['id VARCHAR(50)', 'peso INT', 'boca VARCHAR(50)', 'color VARCHAR(50)', 'cantidad INT'],
  },
  {
    module: 'envases',
    domain: 'Stock',
    domainLabel: 'Stock',
    name: 'stock_producto_terminado',
    cols: ['id VARCHAR(50)', 'codigo VARCHAR(50)', 'peso INT', 'boca VARCHAR(50)', 'cantidad INT'],
  },
  {
    module: 'envases',
    domain: 'Parametros',
    domainLabel: 'Parámetros',
    name: 'parametros_inyectoras',
    cols: ['id INT', 'iny_mold_hrs FLOAT', 'iny_thread_hrs FLOAT', 'iny_color_hrs FLOAT'],
  },
  {
    module: 'envases',
    domain: 'Parametros',
    domainLabel: 'Parámetros',
    name: 'asignaciones_sopladoras',
    cols: ['id VARCHAR(100)', 'sop_machine VARCHAR(20)', 'uid VARCHAR(100)'],
  },
  {
    module: 'envases',
    domain: 'Parametros',
    domainLabel: 'Parámetros',
    name: 'parametros_sopladoras',
    cols: ['id INT', 'sop_ritmo INT', 'sop_mold_hrs FLOAT', 'sop_color_hrs FLOAT'],
  },
  {
    module: 'envases',
    domain: 'Pedidos',
    domainLabel: 'Pedidos',
    name: 'ciclos_peso',
    cols: ['peso INT', 'iny INT', 'cav INT'],
  },
  {
    module: 'envases',
    domain: 'Pedidos',
    domainLabel: 'Pedidos',
    name: 'pedidos_soplado',
    cols: [
      'id VARCHAR(50)',
      'fecha_creacion DATE',
      'codigo_pedido VARCHAR(50)',
      'cantidad INT',
      'estado VARCHAR(30)',
      'entregado INT',
    ],
  },
  {
    module: 'envases',
    domain: 'Pedidos',
    domainLabel: 'Pedidos',
    name: 'productos',
    cols: ['codigo VARCHAR(50)', 'peso INT', 'boca VARCHAR(50)', 'color VARCHAR(50)'],
  },
  {
    module: 'envases',
    domain: 'Despachos',
    domainLabel: 'Despachos',
    name: 'despachos',
    cols: [
      'id VARCHAR(50)',
      'fecha VARCHAR(50)',
      'pedido_id VARCHAR(50)',
      'cliente VARCHAR(100)',
      'cantidad INT',
      'estado_recepcion VARCHAR(30)',
      'cantidad_final INT',
    ],
  },
];

export const TERMOS_SQL_TABLES: EclipseTable[] = [
  {
    module: 'termos',
    domain: 'Produccion',
    domainLabel: 'Producción & Planta',
    name: 'stock_production',
    pk: 'id',
    cols: [
      'id INT',
      'production_date DATE',
      'marca VARCHAR(50)',
      'item_model VARCHAR(50)',
      'quantity INT',
      'created_at TIMESTAMP',
    ],
  },
  {
    module: 'termos',
    domain: 'Produccion',
    domainLabel: 'Producción & Planta',
    name: 'plant_settings',
    pk: 'id',
    cols: [
      'id INT',
      'meta_termos INT',
      'meta_cocinas INT',
      'prod_termos INT',
      'prod_cocinas INT',
      'updated_at TIMESTAMP',
    ],
  },
  {
    module: 'termos',
    domain: 'Pedidos',
    domainLabel: 'Pedidos',
    name: 'orders',
    pk: 'id',
    cols: [
      'id VARCHAR(50)',
      'client VARCHAR(150)',
      'marca VARCHAR(50)',
      'zone VARCHAR(100)',
      'provincia VARCHAR(50)',
      'order_date DATE',
      'q90 INT',
      'q60 INT',
      'q40 INT',
      'qc_GE_B INT',
      'qc_GE_N INT',
      'qc_GE_T INT',
      'qc_GN_B INT',
      'qc_GN_N INT',
      'qc_GN_T INT',
      'canceled TINYINT(1)',
      'created_at TIMESTAMP',
    ],
  },
  {
    module: 'termos',
    domain: 'Pedidos',
    domainLabel: 'Pedidos',
    name: 'order_logs',
    pk: 'id',
    fks: [{ col: 'order_id', ref: 'orders.id' }],
    cols: [
      'id INT',
      'order_id VARCHAR(50)',
      'user_name VARCHAR(50)',
      'change_detail TEXT',
      'logged_at TIMESTAMP',
    ],
  },
  {
    module: 'termos',
    domain: 'Flota',
    domainLabel: 'Flota & Tarifas',
    name: 'providers',
    pk: 'id',
    cols: ['id INT', 'name VARCHAR(100)', 'active TINYINT(1)', 'created_at TIMESTAMP'],
  },
  {
    module: 'termos',
    domain: 'Flota',
    domainLabel: 'Flota & Tarifas',
    name: 'truck_models',
    pk: 'id',
    cols: [
      'id INT',
      'name VARCHAR(50)',
      'cap_90L INT',
      'cap_60L INT',
      'cap_40L INT',
      'cap_cocina INT',
      'created_at TIMESTAMP',
    ],
  },
  {
    module: 'termos',
    domain: 'Flota',
    domainLabel: 'Flota & Tarifas',
    name: 'truck_provider_costs',
    pk: 'id',
    fks: [
      { col: 'truck_model_id', ref: 'truck_models.id' },
      { col: 'provider_id', ref: 'providers.id' },
    ],
    cols: ['id INT', 'truck_model_id INT', 'provider_id INT', 'cost DECIMAL(12,2)'],
  },
  {
    module: 'termos',
    domain: 'Despachos',
    domainLabel: 'Despachos',
    name: 'dispatches',
    pk: 'id',
    fks: [
      { col: 'provider_id', ref: 'providers.id' },
      { col: 'truck_models_id', ref: 'truck_models.id' },
    ],
    cols: [
      'id BIGINT',
      'dispatch_date DATE',
      'name VARCHAR(100)',
      'zone VARCHAR(100)',
      'departure_time TIME',
      'has_turn TINYINT(1)',
      'observaciones TEXT',
      'selected_truck_id INT',
      'provider_id INT',
      'frozen_cost DECIMAL(12,2)',
      'completed TINYINT(1)',
      'created_at TIMESTAMP',
      'truck_models_id INT',
    ],
  },
  {
    module: 'termos',
    domain: 'Despachos',
    domainLabel: 'Despachos',
    name: 'dispatch_lines',
    pk: 'id',
    fks: [
      { col: 'dispatch_id', ref: 'dispatches.id' },
      { col: 'order_id', ref: 'orders.id' },
    ],
    cols: [
      'id INT',
      'dispatch_id BIGINT',
      'order_id VARCHAR(50)',
      'load_order INT',
      'u90 INT',
      'u60 INT',
      'u40 INT',
      'uC_GE_B INT',
      'uC_GE_N INT',
      'uC_GE_T INT',
      'uC_GN_B INT',
      'uC_GN_N INT',
      'uC_GN_T INT',
    ],
  },
];

export const ALL_SQL_TABLES: EclipseTable[] = [...ECLIPSE_TABLES, ...TERMOS_SQL_TABLES];

export interface SqlRelation {
  fromTable: string;
  fromCol: string;
  toTable: string;
  toCol: string;
  cardinality: '1:N';
}

export const TERMOS_RELATIONS: SqlRelation[] = [
  { fromTable: 'orders', fromCol: 'id', toTable: 'order_logs', toCol: 'order_id', cardinality: '1:N' },
  { fromTable: 'orders', fromCol: 'id', toTable: 'dispatch_lines', toCol: 'order_id', cardinality: '1:N' },
  {
    fromTable: 'dispatches',
    fromCol: 'id',
    toTable: 'dispatch_lines',
    toCol: 'dispatch_id',
    cardinality: '1:N',
  },
  {
    fromTable: 'providers',
    fromCol: 'id',
    toTable: 'truck_provider_costs',
    toCol: 'provider_id',
    cardinality: '1:N',
  },
  {
    fromTable: 'providers',
    fromCol: 'id',
    toTable: 'dispatches',
    toCol: 'provider_id',
    cardinality: '1:N',
  },
  {
    fromTable: 'truck_models',
    fromCol: 'id',
    toTable: 'truck_provider_costs',
    toCol: 'truck_model_id',
    cardinality: '1:N',
  },
  {
    fromTable: 'truck_models',
    fromCol: 'id',
    toTable: 'dispatches',
    toCol: 'truck_models_id',
    cardinality: '1:N',
  },
];

export interface CriterioFinding {
  id: string;
  col: string;
  cat: string;
  sev: 'critica' | 'advertencia' | 'info';
  sevLabel: string;
  human: boolean;
  evidence: string;
  action: string;
  sql: string;
  conf: string;
  resolved: boolean;
}

export const INITIAL_CRITERIO_FINDINGS: CriterioFinding[] = [
  {
    id: 'DQ-004',
    col: 'order_date',
    cat: 'Formato',
    sev: 'critica',
    sevLabel: 'Crítica',
    human: true,
    evidence: 'Formatos: ISO 9, barra 16, guión 1. Ambiguas (<=12): 10. Inválidas: 29/02/2025.',
    action: 'Estandarizar a ISO-8601 (YYYY-MM-DD) tras confirmar convención regional (DD/MM vs MM/DD).',
    sql: 'SELECT order_id, order_date FROM raw_orders WHERE TRY_CAST(order_date AS DATE) IS NULL;',
    conf: '58%',
    resolved: false,
  },
  {
    id: 'DQ-001',
    col: 'order_id',
    cat: 'Duplicados · Fila exacta',
    sev: 'critica',
    sevLabel: 'Crítica',
    human: false,
    evidence: '1 fila(s) 100% idénticas en todas sus columnas (incluidos espacios y mayúsculas).',
    action: 'Eliminar copias idénticas en staging antes de calcular ingresos o conteo de pedidos.',
    sql: 'DELETE FROM stg_orders a USING stg_orders b WHERE a.ctid < b.ctid AND a.order_id = b.order_id;',
    conf: '98%',
    resolved: false,
  },
  {
    id: 'DQ-010',
    col: 'currency',
    cat: 'Faltantes',
    sev: 'advertencia',
    sevLabel: 'Advertencia',
    human: true,
    evidence: '3 de 26 filas sin dato válido. Tokens literales: <vacio>.',
    action: 'Confirmar moneda contable aplicable; no imputar por defecto para evitar distorsión de revenue.',
    sql: "df['currency'] = df['currency'].replace('', np.nan) # Validar contra ERP",
    conf: '55%',
    resolved: false,
  },
  {
    id: 'DQ-009',
    col: 'total_amount',
    cat: 'Valor extremo',
    sev: 'advertencia',
    sevLabel: 'Advertencia',
    human: true,
    evidence: '4 valor(es) extremos plausibles (> 146.600): ORD-2006=1.850.000, ORD-2010=1.120.000.',
    action: 'No eliminar ni marcar como error crítico: segmentar canal B2B mayorista al medir ticket promedio.',
    sql: 'SELECT * FROM stg_orders WHERE total_amount > 146600 ORDER BY total_amount DESC;',
    conf: '61%',
    resolved: false,
  },
  {
    id: 'DQ-008',
    col: 'total_amount',
    cat: 'Consistencia',
    sev: 'advertencia',
    sevLabel: 'Advertencia',
    human: true,
    evidence: 'Valores negativos observados en "total_amount": ORD-2008=-4500.',
    action: 'Separar notas de crédito o reembolsos reales de errores de carga antes de reportar neto.',
    sql: "df.assign(tipo=np.where(df['total_amount'] < 0, 'nota_credito', 'venta'))",
    conf: '64%',
    resolved: false,
  },
  {
    id: 'DQ-011',
    col: 'currency',
    cat: 'Consistencia',
    sev: 'info',
    sevLabel: 'Informativa',
    human: false,
    evidence: 'Variantes de capitalización en "currency": ARS / ars.',
    action: 'Normalizar a catálogo canónico en mayúsculas para evitar categorías partidas en BI.',
    sql: 'UPDATE stg_orders SET currency = UPPER(TRIM(currency));',
    conf: '92%',
    resolved: false,
  },
];

export const PIPELINE_STEPS = [
  {
    step: 'Etapa 01',
    title: 'Ingesta y Captura Segura',
    body: 'Formularios aislados, APIs REST paginadas y webhooks que ingresan datos sin exponer ni alterar las bases maestras.',
  },
  {
    step: 'Etapa 02',
    title: 'Limpieza y Validación',
    body: 'Estandarización de identificadores, formatos de fecha y duración, detección de nulos, duplicados y registros sin respaldo contable.',
  },
  {
    step: 'Etapa 03',
    title: 'Modelado y Data Mart',
    body: 'Bases históricas incrementales, tablas relacionales normalizadas (PK/FK) y reglas de negocio unificadas antes de visualizar.',
  },
  {
    step: 'Etapa 04',
    title: 'Business Intelligence',
    body: 'Tableros ejecutivos en Power BI y Looker Studio con Pareto, Treemap, filtros dinámicos y métricas accionables (SLA, OTD y costos).',
  },
];

export const OPERATIONAL_BOTTLENECKS = [
  {
    title: 'Datos efímeros y manuales',
    detail:
      'El presentismo se registraba en bloques diarios en hojas mensuales que se borraban en cada cierre (del 20 al 19), destruyendo la trazabilidad histórica.',
  },
  {
    title: 'Telemetría y ruteo desconectados',
    detail:
      'Reportes GPS descargados manualmente con duraciones en texto, sin cruzar entradas y salidas de geocercas de planta ni rutas planificadas en el TMS.',
  },
  {
    title: 'Inconsistencia en maestros',
    detail:
      'Patentes con espacios variables, categorías duplicadas por mayúsculas/minúsculas y celdas vacías que generaban valores nulos en los indicadores.',
  },
  {
    title: 'Fugas de control administrativo',
    detail:
      'Egresos cargados en texto libre sin Orden de Pago ni proveedor asignado, y horas extra sin conciliación visual contra horas pagadas o banco de horas.',
  },
  {
    title: 'Exposición y fragilidad en captura',
    detail:
      'Denuncias de siniestros en documentos de texto propensos a errores de formato o planillas compartidas con riesgo de alterar registros históricos.',
  },
];

export const QUADMIND_TABLES = [
  {
    table: 'Pedidos_Detalle',
    granularity: '1 fila por pedido',
    metrics:
      'Estado (Entregado/Fallido/Pendiente), motivo de falla, ventana horaria, llegada vs. planificado, demora (min), OTD y SLA.',
  },
  {
    table: 'Rutas_Detalle',
    granularity: '1 fila por ruta',
    metrics:
      'Estado de ruta, desvíos de salida y regreso (min), duración real (hs), kilómetros proyectados vs. reales y total de pedidos.',
  },
  {
    table: 'Resumen_Diario',
    granularity: '1 fila por fecha (Upsert)',
    metrics:
      'Rutas activas/finalizadas, km totales, % Visitas Fallidas, paradas visitadas vs. totales, % OTD, % SLA y desvío promedio ETA.',
  },
  {
    table: 'Destinatarios_Activos',
    granularity: '1 fila por Cliente / POI',
    metrics:
      'Código POI, razón social, agrupación, total histórico de repartos y fecha del último reparto.',
  },
];

export const DATA_MART_SOURCES = [
  {
    source: 'Citaciones',
    origin: 'Operación interna',
    contribution:
      'Planta asignada, conductor, horario de citación, inicio y salida; indicador de presencia en citaciones.',
  },
  {
    source: 'Rutas_Detalle',
    origin: 'QuadMinds (TMS)',
    contribution:
      'Confirmación de existencia en TMS y respaldo del horario de salida real si falta en citaciones.',
  },
  {
    source: 'Pedidos_Detalle',
    origin: 'QuadMinds (TMS)',
    contribution:
      'Conteo agregado por viaje de pedidos evaluados y cumplidos en SLA y puntualidad OTD.',
  },
  {
    source: 'Planta',
    origin: 'Sitrack (GPS)',
    contribution:
      'Geocerca real de planta, hora de llegada, tiempo de carga y hora estimada de finalización.',
  },
];

export const ARCHITECTURAL_DECISIONS = [
  {
    step: 'Decisión 01',
    title: 'Eficiencia en costos (Serverless)',
    body: 'Implementación sobre Google Apps Script para webhooks y procesos batch en lugar de servidores dedicados: cero costo fijo de infraestructura y mantenimiento mínimo.',
  },
  {
    step: 'Decisión 02',
    title: 'Calidad y gobierno defensivo',
    body: 'Controles automáticos de duplicados, conciliación de registros contra horas-flota, detección de egresos sin respaldo y bloqueo diario de históricos.',
  },
  {
    step: 'Decisión 03',
    title: 'Resiliencia ante límites de API',
    body: 'Paginación por lotes, reintentos ante errores HTTP 429/5xx y cursores persistentes para ejecutar cargas históricas anuales de forma idempotente.',
  },
  {
    step: 'Decisión 04',
    title: 'Diseño orientado al usuario',
    body: 'Parámetros dinámicos (Total vs. Promedio) y vistas consolidadas que evitan saturación visual y permiten que cada área consulte datos sin depender de código.',
  },
];

export const CORE_CAPABILITIES = [
  {
    layer: 'Ingesta Externa (Push & Pull)',
    title: 'Integración de GPS y APIs REST',
    description:
      'Webhooks HTTPS para eventos en tiempo real y conectores ETL paginados sobre APIs REST con descarga paralela y manejo de errores.',
    patterns: 'Webhooks · APIs REST · Paginación · Reintentos',
  },
  {
    layer: 'ETL & Automatización',
    title: 'Procesos Programados Sin Servidor',
    description:
      'Actualizaciones incrementales por clave compuesta, idempotencia por fecha, reglas de negocio automáticas y bloqueos diarios programados.',
    patterns: 'Upsert · Triggers · Apps Script · Python',
  },
  {
    layer: 'Modelado & Data Mart',
    title: 'Arquitectura Tabular y SQL',
    description:
      'Bases históricas planas, Data Marts consolidados de 26 columnas, esquemas SQL normalizados (PK/FK) y cálculos de ventanas horarias.',
    patterns: 'SQL DDL · Normalización · Granularidad · Clave compuesta',
  },
  {
    layer: 'Calidad & Auditoría',
    title: 'Controles Defensivos de Datos',
    description:
      'Normalización de patentes y categorías con RegEx, auditoría de duplicados en tres niveles y detección de registros sin respaldo.',
    patterns: 'RegEx · Deduplicación · Revisión humana · Taxonomías',
  },
  {
    layer: 'Business Intelligence',
    title: 'Visualización y Storytelling Ejecutivo',
    description:
      'Tableros en Power BI y Looker Studio con parámetros dinámicos, Pareto 80/20, Treemap, semáforos y comparativas claras de impacto.',
    patterns: 'Power BI · DAX · Looker Studio · KPIs SLA/OTD',
  },
  {
    layer: 'Captura en Origen',
    title: 'Prevención de Errores en Campo',
    description:
      'Formularios aislados y herramientas internas con catálogos unificados para asegurar consistencia antes de que el dato llegue a BI.',
    patterns: 'Google Forms · Maestros compartidos · Validaciones',
  },
];

export const EXPERIENCE = [
  {
    period: '2026 – Actualidad',
    company: 'Sabores Express',
    featured: true,
    role: 'Analista de Datos',
    description:
      'Diseño de Data Marts y automatización ETL desde APIs y telemetría GPS hacia tableros ejecutivos en Looker Studio (presentismo, horas extra 50%/100%, detenciones, costos, OTD y SLA). Desarrollo de herramienta web modular de 8 áreas para reducir errores de carga en origen.',
  },
  {
    period: '2025 – 2026',
    company: 'Express Logística',
    featured: false,
    role: 'Analista de Sustentabilidad y Documental',
    description:
      'Seguimiento de KPIs de flota, auditoría de desvíos por telemetría (Ituran), control de jornadas y análisis operativo de facturación, combustible (YPF/AXION), siniestros y multas en Apptitude, SICOP, GCG y Applog.',
  },
  {
    period: '2017 – 2024',
    company: 'Mensajería Germán',
    featured: false,
    role: 'Gestora Logística y Financiera',
    description:
      'Gestión integral del ciclo de facturación en ARCA, remisión y cobranzas para cuentas corporativas y particulares, asegurando conciliación de registros, trazabilidad documental y control riguroso de volúmenes financieros.',
  },
];

export const EDUCATION = [
  {
    period: '2026 – En curso',
    degree: 'Tecnicatura en Data Science',
    institution: 'Teclab Instituto Técnico Superior',
  },
  {
    period: '2024 – En curso',
    degree: 'Ingeniería en Transporte',
    institution: 'Universidad Nacional de San Martín (UNSAM)',
  },
];

export const STACK_GROUPS = [
  {
    title: 'BI & Visualización',
    description:
      'Power BI (DAX, Power Query), Looker Studio, Excel Avanzado y storytelling ejecutivo.',
  },
  {
    title: 'Datos, SQL & Automatización',
    description:
      'SQL (MySQL, SQLite, modelado relacional), Python (Pandas, NumPy, Matplotlib, Seaborn), ETL, EDA y APIs REST.',
  },
  {
    title: 'Fuentes Operativas & Gestión',
    description:
      'Google Sheets, Apps Script, QuadMinds (TMS), Sitrack/Ituran (GPS), Apptitude, SICOP, GCG y Applog.',
  },
  {
    title: 'Complementarias (resumidas)',
    description:
      'Herramientas web operativas internas, nociones de redes, ciberseguridad y soporte IT, y diseño visual (Canva, Photoshop, Illustrator).',
  },
];
