import type { CaseStudy, SqlDomain, SqlModuleId } from '../data/portfolioData';

export const CONTACT_ROLE_EN = 'Data Analyst · Business Intelligence & ETL';

export const NAV_ITEMS_EN = [
  { id: 'inicio', label: 'Home', mobileLabel: 'Home' },
  { id: 'casos-de-estudio', label: 'Case studies', mobileLabel: 'Case studies' },
  { id: 'proyectos-interactivos', label: 'Projects', mobileLabel: 'Projects' },
  { id: 'arquitectura-stack', label: 'Architecture', mobileLabel: 'Architecture' },
  { id: 'trayectoria', label: 'Experience', mobileLabel: 'Experience' },
  { id: 'contacto', label: 'Contact', mobileLabel: 'Contact' },
] as const;

export const CASE_STUDIES_EN: CaseStudy[] = [
  {
    id: 'caso-01',
    kicker: 'Case 01 · GPS, TMS Integration & Data Mart',
    title: 'Telemetry, Routing & Plant Turnaround Times',
    icon: 'satellite',
    challenge:
      'GPS telemetry and planned routes were downloaded separately in manual spreadsheets, preventing accurate tracking of real loading times, late departures, and SLA/OTD compliance.',
    approach:
      'Automated integration of both sources with internal dispatch operations into a unified trip-level Data Mart, featuring timezone normalization, stop pairing, and a dynamic Total vs. Average view.',
    impact:
      'Eliminated manual downloads and enabled daily monitoring of plant dwell times, 60-minute departure SLA compliance, and route deviations by site and vehicle.',
    technicalDetail:
      'Real-time ingestion via HTTP POST webhook (UTC to Argentina timezone conversion, open stop pairing, and plant geofences). Paginated ETL connector in Apps Script fetching in batches of 10, retrying HTTP 429/5xx errors, with a persistent cursor for annual historical backfills. 26-column BD_LookerStudio Data Mart enforcing the 30m + 30m = 60m rule, midnight-cross correction (+1440 min), and record-count audits against fleet-hours.',
    tools: ['Looker Studio', 'SQL / Data Mart', 'REST APIs', 'Apps Script', 'ETL'],
    target: { tab: 'sabores', sub: 'detenciones' },
  },
  {
    id: 'caso-02',
    kicker: 'Case 02 · Operational Finance & Auditing',
    title: 'Fleet Costs & Expense Control',
    icon: 'receipt',
    challenge:
      'Maintenance and distribution expenses were logged as free text with inconsistent license plates and no separation between calendar dates and accounting close months, obscuring cost overruns.',
    approach:
      'Automated license plate normalization, structured expense classification (payroll, maintenance, and variable spend), Purchase Order extraction, and Pareto 80/20, Treemap, and scatter views.',
    impact:
      'Exposed unlinked records missing a vendor or Purchase Order, pinpointed the vehicles and repair shops driving the highest spend, and established cost-per-module unit economics.',
    technicalDetail:
      'Mercosur license plate normalization via regular expressions (ARRAYFORMULA + REGEXREPLACE), explicit separation between accounting close and operational date, RegEx extraction of bank IDs and Purchase Orders (PO) to isolate incomplete entries, and multi-source blending for regional unit-economics KPIs.',
    tools: ['Looker Studio', 'Google Sheets', 'RegEx', 'Data Auditing'],
    target: { tab: 'sabores', sub: 'gastos' },
  },
  {
    id: 'caso-03',
    kicker: 'Case 03 · People Analytics & Reconciliation',
    title: 'Staffing, Attendance & Overtime',
    icon: 'clock',
    challenge:
      'Attendance was tracked on monthly sheets that were wiped and renamed every payroll cycle, destroying historical traceability and complicating overtime worked vs. paid reconciliation.',
    approach:
      'Migrated to a flat historical database with deduplicated incremental upserts, standardized categories, and a multi-operation dashboard tracking overtime bank balances.',
    impact:
      'Preserved full historical traceability, standardized punctuality tracking (including night shifts), and enabled labor cost and variance control from a single executive view.',
    technicalDetail:
      'Built BD_Historica using composite-key upsert logic (Date | Last Name | First Name), automated 5x1 rest-day scheduling, daily 10:00 AM scheduled locking to protect data before reporting, and null/casing cleanup across Power Query and Apps Script.',
    tools: ['Looker Studio', 'Power Query', 'Apps Script', 'Tabular Modeling'],
    target: { tab: 'sabores', sub: 'presentismo' },
  },
  {
    id: 'caso-04',
    kicker: 'Case 04 · Road Safety, Fines & Secure Capture',
    title: 'Fleet Incidents, Fines & Source Data Quality',
    icon: 'clipboard',
    challenge:
      'Incident reports arrived in loose text documents prone to formatting errors, and fine logs failed to separate early-payment discounts from nominal financial exposure.',
    approach:
      'Standardized data capture using isolated forms, an operational incident taxonomy, and interactive Power BI dashboards analyzing recurrence, peak hours, and cost resolution.',
    impact:
      'Protected master database integrity, prioritized preventive coaching around the highest-risk hours and maneuvers, and quantified potential savings from voluntary early payment.',
    technicalDetail:
      'Isolated Google Forms capture without exposing the consolidated database, truck-delivery incident taxonomy (canopy strikes, blind spots, low-speed turns), and Power BI + Excel dashboards tracking resolution outcomes (driver deduction vs. operating fine). Paired with an internal web app to prevent entry errors at the source.',
    tools: ['Power BI', 'Excel', 'DAX', 'Google Forms', 'Data Quality'],
    target: { tab: 'siniestros-multas', sub: 'siniestros' },
  },
];

export const SQL_MODULE_LABELS_EN: Record<SqlModuleId, string> = {
  envases: 'Packaging & Blow Molding',
  termos: 'Appliances & Fleet',
};

export const SQL_DOMAIN_LABELS_EN: Record<SqlDomain, string> = {
  Produccion: 'Production & Plant',
  Stock: 'Inventory',
  Parametros: 'Parameters',
  Pedidos: 'Orders',
  Flota: 'Fleet & Rates',
  Despachos: 'Dispatches',
};

export const PIPELINE_STEPS_EN = [
  {
    step: 'Stage 01',
    title: 'Ingestion & Secure Capture',
    body: 'Isolated forms, paginated REST APIs, and webhooks that bring data in without exposing or altering master datasets.',
  },
  {
    step: 'Stage 02',
    title: 'Cleaning & Validation',
    body: 'Standardized identifiers, date and duration formats, null and duplicate detection, and flagging of unbacked records.',
  },
  {
    step: 'Stage 03',
    title: 'Modeling & Data Mart',
    body: 'Incremental historical tables, normalized relational schemas (PK/FK), and unified business rules applied before visualization.',
  },
  {
    step: 'Stage 04',
    title: 'Business Intelligence',
    body: 'Executive Power BI and Looker Studio dashboards featuring Pareto, Treemap, dynamic filters, and actionable SLA/OTD/cost KPIs.',
  },
];

export const ARCHITECTURAL_DECISIONS_EN = [
  {
    step: 'Decision 01',
    title: 'Cost efficiency (Serverless)',
    body: 'Built on Google Apps Script for webhooks and batch jobs instead of dedicated servers: zero fixed infrastructure cost and minimal maintenance.',
  },
  {
    step: 'Decision 02',
    title: 'Defensive quality & governance',
    body: 'Automated duplicate checks, record-count reconciliation against fleet-hours, detection of unbacked expenses, and daily historical sheet locks.',
  },
  {
    step: 'Decision 03',
    title: 'Resilience to API limits',
    body: 'Batch pagination, HTTP 429/5xx retry logic, and persistent cursors to run full-year historical backfills idempotently.',
  },
  {
    step: 'Decision 04',
    title: 'User-centered analytics UX',
    body: 'Dynamic parameters (Total vs. Average) and consolidated views that avoid visual clutter and empower teams without touching code.',
  },
];

export const DATA_MART_SOURCES_EN = [
  {
    source: 'Dispatches',
    origin: 'Internal operations',
    contribution:
      'Assigned plant, driver, scheduled dispatch time, start and departure times; dispatch presence flag.',
  },
  {
    source: 'Rutas_Detalle',
    origin: 'QuadMinds (TMS)',
    contribution:
      'Confirms route presence in TMS and serves as fallback for actual departure time when missing in dispatches.',
  },
  {
    source: 'Pedidos_Detalle',
    origin: 'QuadMinds (TMS)',
    contribution:
      'Trip-level aggregated count of evaluated orders meeting delivery window SLA and OTD punctuality.',
  },
  {
    source: 'Plant Geofence',
    origin: 'Sitrack (GPS)',
    contribution:
      'Actual plant geofence, arrival time, loading duration, and estimated load completion timestamp.',
  },
];

export const QUADMIND_TABLES_EN = [
  {
    table: 'Pedidos_Detalle',
    granularity: '1 row per order',
    metrics:
      'Status (Delivered/Failed/Pending), failure reason, time window, actual vs. planned arrival, delay (min), OTD, and SLA.',
  },
  {
    table: 'Rutas_Detalle',
    granularity: '1 row per route',
    metrics:
      'Route status, departure and return deviations (min), actual duration (hrs), planned vs. actual km, and total orders.',
  },
  {
    table: 'Resumen_Diario',
    granularity: '1 row per date (Upsert)',
    metrics:
      'Active/completed routes, total km, % Failed Visits, visited vs. total stops, % OTD, % SLA, and average ETA deviation.',
  },
  {
    table: 'Destinatarios_Activos',
    granularity: '1 row per Client / POI',
    metrics:
      'POI code, business name, grouping, historical delivery count, and last delivery date.',
  },
];

export const OPERATIONAL_BOTTLENECKS_EN = [
  {
    title: 'Ephemeral manual data',
    detail:
      'Attendance was tracked as daily blocks inside monthly sheets wiped every closing cycle (20th to 19th), destroying historical traceability.',
  },
  {
    title: 'Disconnected telemetry & routing',
    detail:
      'Manually exported GPS reports with text-formatted durations, never cross-checked against plant geofence events or TMS routes.',
  },
  {
    title: 'Inconsistent master data',
    detail:
      'License plates with varying spaces, case-duplicated categories, and blank cells producing nulls across executive metrics.',
  },
  {
    title: 'Administrative control gaps',
    detail:
      'Free-text expenses missing a Purchase Order or vendor, plus overtime without visual reconciliation against paid hours or hour banks.',
  },
  {
    title: 'Fragile, exposed data capture',
    detail:
      'Incident claims submitted in editable Word docs or shared spreadsheets with high risk of formatting errors and historical edits.',
  },
];

export const CORE_CAPABILITIES_EN = [
  {
    layer: 'External Ingestion (Push & Pull)',
    title: 'GPS & REST API Integration',
    description:
      'HTTPS webhooks for real-time telemetry events and paginated REST API ETL connectors with parallel batching and error handling.',
    patterns: 'Webhooks · REST APIs · Pagination · Retries',
  },
  {
    layer: 'ETL & Automation',
    title: 'Serverless Scheduled Pipelines',
    description:
      'Composite-key incremental upserts, date-level idempotency, automated business rules, and scheduled daily protection locks.',
    patterns: 'Upsert · Triggers · Apps Script · Python',
  },
  {
    layer: 'Modeling & Data Mart',
    title: 'Tabular & SQL Architecture',
    description:
      'Flat historical tables, 26-column consolidated Data Marts, normalized SQL schemas (PK/FK), and time-window calculations.',
    patterns: 'SQL DDL · Normalization · Granularity · Composite keys',
  },
  {
    layer: 'Quality & Auditing',
    title: 'Defensive Data Controls',
    description:
      'RegEx plate and category normalization, three-tier duplicate auditing, and unbacked financial record detection.',
    patterns: 'RegEx · Deduplication · Human review · Taxonomies',
  },
  {
    layer: 'Business Intelligence',
    title: 'Executive Visualization & Storytelling',
    description:
      'Power BI and Looker Studio dashboards featuring dynamic parameters, Pareto 80/20, Treemap, status indicators, and impact comparisons.',
    patterns: 'Power BI · DAX · Looker Studio · SLA/OTD KPIs',
  },
  {
    layer: 'Source Capture',
    title: 'Field-Level Error Prevention',
    description:
      'Isolated forms and internal operational tools backed by unified catalogs to ensure data consistency before it reaches BI.',
    patterns: 'Google Forms · Shared masters · Validations',
  },
];

export const EXPERIENCE_EN = [
  {
    period: '2026 – Present',
    company: 'Sabores Express', // Kept real per user instruction
    featured: true,
    role: 'Data Analyst',
    description:
      'Designed Data Marts and automated ETL pipelines from APIs and GPS telemetry into executive Looker Studio dashboards (attendance, 50%/100% overtime, downtime, costs, OTD, and SLA). Built an 8-module internal web tool to prevent data-entry errors at the source.',
  },
  {
    period: '2025 – 2026',
    company: 'Express Logística',
    featured: false,
    role: 'Sustainability & Documentation Analyst',
    description:
      'Monitored fleet KPIs, audited telemetry deviations (Ituran), controlled shift compliance, and analyzed billing, fuel consumption (YPF/AXION), incidents, and traffic fines across Apptitude, SICOP, GCG, and Applog.',
  },
  {
    period: '2017 – 2024',
    company: 'Mensajería Germán',
    featured: false,
    role: 'Logistics & Financial Coordinator',
    description:
      'Managed end-to-end ARCA invoicing, waybills, and collections for corporate and retail accounts, ensuring record reconciliation, document traceability, and strict financial volume control.',
  },
];

export const EDUCATION_EN = [
  {
    period: '2026 – In progress',
    degree: 'Associate Degree in Data Science',
    institution: 'Teclab Higher Technical Institute',
  },
  {
    period: '2024 – In progress',
    degree: 'B.S. in Transportation Engineering',
    institution: 'National University of San Martín (UNSAM)',
  },
];

export const STACK_GROUPS_EN = [
  {
    title: 'BI & Visualization',
    description:
      'Power BI (DAX, Power Query), Looker Studio, Advanced Excel, and executive storytelling.',
  },
  {
    title: 'Data, SQL & Automation',
    description:
      'SQL (MySQL, SQLite, relational modeling), Python (Pandas, NumPy, Matplotlib, Seaborn), ETL, EDA, and REST APIs.',
  },
  {
    title: 'Operational Sources & Platforms',
    description:
      'Google Sheets, Apps Script, QuadMinds (TMS), Sitrack/Ituran (GPS), Apptitude, SICOP, GCG, and Applog.',
  },
  {
    title: 'Complementary (Summary)',
    description:
      'Internal operational web tools, fundamentals of networking, cybersecurity and IT support, plus visual design (Canva, Photoshop, Illustrator).',
  },
];

export const CONTACT_TOPICS_ES = [
  'Oportunidad laboral · Analista de Datos / BI',
  'Entrevista o proceso de selección',
  'Proyecto de tableros (Power BI / Looker Studio)',
  'Modelado SQL, calidad de datos o ETL',
];

export const CONTACT_TOPICS_EN = [
  'Job opportunity · Data / BI Analyst',
  'Interview or hiring process',
  'Dashboard project (Power BI / Looker Studio)',
  'SQL modeling, data quality, or ETL',
];
