/** Contenido centralizado para props y mantenimiento */

export const brand = {
  name: "DroneAr",
  /** Texto del isologotipo (slogan bajo la marca) */
  slogan: "Soluciones aéreas inteligentes",
  tagline: "Inteligencia territorial para ejecutar con números, no con supuestos.",
  logoUrl: "/DroneAr-logo.jpeg",
  email: "contacto@dronear.com",
  phoneDisplay: "+54 9 11 0000-0000",
  whatsappE164: "5491100000000",
  address: "Buenos Aires, Argentina · Cobertura nacional",
};

export const navLinks = [
  { href: "#valor", label: "Valor" },
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#industrias", label: "Industrias" },
  { href: "#casos", label: "Casos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Imágenes reales en /public/images/: el nombre de archivo describe el tipo de trabajo.
 * `src` debe coincidir exactamente con el archivo (mayúsculas/minúsculas).
 */
export const workGallery = [
  {
    src: "/images/mapeo_3d_cantera.jpeg",
    title: "Mapeo 3D · cantera",
    caption: "Modelo topográfico para volumetría y seguimiento de frente.",
  },
  {
    src: "/images/mapeo_3d_cantera_02.jpeg",
    title: "Fotogrametría · extracción",
    caption: "Reconstrucción 3D del terreno para obra y minería.",
  },
  {
    src: "/images/Inspeccion_linea_altatension.jpeg",
    title: "Inspección · línea de alta tensión",
    caption: "Relevamiento aéreo de infraestructura eléctrica.",
  },
  {
    src: "/images/inspeccion_torretelecomunicaciones_01.jpeg",
    title: "Inspección · torre de telecomunicaciones",
    caption: "Documentación visual para mantenimiento y priorización.",
  },
  {
    src: "/images/inspeccion_torretelecomunicaciones_02.jpeg",
    title: "Torres y radiantes",
    caption: "Acercamiento controlado sin exposición innecesaria en altura.",
  },
  {
    src: "/images/inspeccion_termica_panel_solar_02.jpeg",
    title: "Inspección térmica · parque solar",
    caption: "Detección de anomalías térmicas en módulos fotovoltaicos.",
  },
  {
    src: "/images/inspeccion_termica_panel_solar_03.jpeg",
    title: "Termografía · fotovoltaico",
    caption: "Priorización de intervención por puntos calientes.",
  },
  {
    src: "/images/inspeccion_termica_01.jpeg",
    title: "Inspección térmica",
    caption: "Diagnóstico por firma térmica en activos industriales.",
  },
  {
    src: "/images/inspeccion_termica_04.jpeg",
    title: "Inspección térmica · instalación",
    caption: "Registro repetible para auditoría y mantenimiento.",
  },
  {
    src: "/images/inspeccion_termica_ducto.jpeg",
    title: "Inspección térmica · ducto",
    caption: "Seguimiento de infraestructura lineal.",
  },
  {
    src: "/images/inspeccion_pozo_1.jpeg",
    title: "Inspección · pozo",
    caption: "Acceso seguro a estructuras de difícil alcance.",
  },
  {
    src: "/images/inspeccion_pozo_gas.jpeg",
    title: "Inspección · pozo y gas",
    caption: "Documentación en entornos sensibles.",
  },
  {
    src: "/images/inspeccion_pozo_chimenea.jpeg",
    title: "Inspección · pozo / chimenea",
    caption: "Visual detallada para ingeniería y HSE.",
  },
];

export const heroContent = {
  eyebrow: "No vendemos drones. Vendemos decisiones.",
  headline: "Transformamos datos aéreos en decisiones estratégicas",
  subheadline:
    "Relevamos, procesamos y entregamos indicadores listos para presupuestar, auditar y ejecutar: menos incertidumbre operativa, más control de costos y riesgo.",
  primaryCta: { label: "Solicitar análisis", href: "#contacto" },
  secondaryCta: { label: "Hablar con un especialista", href: "#contacto" },
  stats: [
    { value: "−35%", label: "tiempo de inspección vs método tradicional" },
    { value: "ROI", label: "modelado por escenario y rubro" },
    { value: "24–72h", label: "ventana típica de entrega de informe" },
  ],
};

export const problemSolution = {
  title: "De la estimación al número que cierra en comité",
  problems: [
    {
      title: "Falta de visibilidad",
      text: "Áreas extensas, activos críticos o lotes heterogéneos sin una foto única y comparable en el tiempo.",
    },
    {
      title: "Decisiones basadas en estimaciones",
      text: "Avances de obra, stocks o salud de cultivo se discuten con muestreos parciales y sesgo humano.",
    },
    {
      title: "Costos ocultos",
      text: "Retrabajos, sobrefertilización, paradas innecesarias o multas por desvíos no detectados a tiempo.",
    },
  ],
  solutions: [
    {
      title: "Datos precisos y auditables",
      text: "Georreferenciación, ortomosaicos y modelos que soportan mediciones repetibles y trazabilidad.",
    },
    {
      title: "Monitoreo continuo",
      text: "Series temporales para ver tendencias: obra, cantera, cultivo o infraestructura en el mismo marco.",
    },
    {
      title: "Análisis orientado a acción",
      text: "Capas, índices y alertas traducidas a prioridades: dónde intervenir primero y con qué presupuesto.",
    },
  ],
};

export const serviceBlocks = [
  {
    id: "inteligencia",
    title: "Inteligencia territorial",
    summary:
      "Base numérica para licitar, planificar y certificar sin depender de relevamientos anecdóticos.",
    items: [
      {
        name: "Fotogrametría 2D/3D",
        problem: "Planos desactualizados o terrenos que cambian entre visita y visita.",
        benefit: "Menos replanteos y reclamos: un modelo único negocia con obra y proveedores.",
      },
      {
        name: "Mediciones y límites",
        problem: "Disputas por superficies, niveles o alineaciones mal documentadas.",
        benefit: "Expedientes defendibles: reduce litigios y retrabajo en movimiento de suelos.",
      },
      {
        name: "Volumetría",
        problem: "Inventarios de stockpile y extracción estimados a ojo o con muestreo insuficiente.",
        benefit: "Producción y logística con números conciliables: auditoría, facturación y control de merma.",
      },
    ],
  },
  {
    id: "monitoreo",
    title: "Monitoreo y control",
    summary:
      "Seguimiento objetivo del avance real frente al plan: ideal para obra pública, privada y contratos EPC.",
    items: [
      {
        name: "Seguimiento de obra",
        problem: "Certificaciones de avance subjetivas o con poca cobertura espacial.",
        benefit: "Alineá pagos y cronogramas con evidencia georreferenciada por fecha.",
      },
      {
        name: "Detección de desvíos",
        problem: "Desvíos de plataforma, volumetría o trazado que aparecen tarde en el costo.",
        benefit: "Corrección temprana: menos demolición parcial y menos penalidades contractuales.",
      },
    ],
  },
  {
    id: "agro",
    title: "Agricultura de precisión",
    summary:
      "Traducimos firma espectral en mapas de manejo: riego, nutrición y sanidad con dosis variable.",
    items: [
      {
        name: "Multiespectral",
        problem: "Estrés o heterogeneidad del lote invisible hasta que impacta el rinde.",
        benefit: "Priorizás visitas de campo y ajustás insumos donde realmente paga.",
      },
      {
        name: "Estrés hídrico y salud de cultivos",
        problem: "Riego y fertilización uniformes que diluyen margen en zonas ya satisfechas.",
        benefit: "Ahorro de agua y fertilizante con techo de rinde: menos costo por tonelada.",
      },
      {
        name: "Alerta temprana",
        problem: "Plagas o enfermedades detectadas cuando ya hay pérdida económica.",
        benefit: "Ventana de tratamiento más amplia: menos hectáreas comprometidas.",
      },
    ],
  },
  {
    id: "inspeccion",
    title: "Inspección técnica",
    summary:
      "Activos críticos documentados sin exponer equipos a trabajo en altura innecesario.",
    items: [
      {
        name: "Infraestructura energética y telecom",
        problem: "Paradas largas o inspecciones riesgosas para verificar puntos puntuales.",
        benefit: "Priorización de mantenimiento: menos outage y mejor ratio costo/cobertura.",
      },
      {
        name: "Lugares peligrosos o de difícil acceso",
        problem: "Checklists incompletos por zonas inaccesibles o normativa estricta.",
        benefit: "Reducción de riesgo laboral y registro visual repetible para auditorías.",
      },
    ],
  },
];

export const industries = [
  {
    sector: "Agro",
    icon: "leaf",
    examples: [
      "NDVI y mapas de dosis variable para soja, maíz y trigo.",
      "Vitivinicultura: zonas de vigor y estrés hídrico antes de cosecha.",
      "Invernaderos e intensivos: detección temprana de anomalías por lote.",
    ],
  },
  {
    sector: "Construcción",
    icon: "building",
    examples: [
      "DTM/DSM para cálculo de movimiento de suelo y replanteo.",
      "Certificación de avance frente a planos BIM o cronograma.",
      "Control de desvíos en plataformas, zanjas y estructuras.",
    ],
  },
  {
    sector: "Minería",
    icon: "mountain",
    examples: [
      "Volumetría de stockpiles y pilas para producción y auditoría.",
      "Seguimiento de frentes de cantera y extracción.",
      "Documentación para conciliación con transporte y planta.",
    ],
  },
  {
    sector: "Energía",
    icon: "bolt",
    examples: [
      "Torres y líneas: inspección visual con zoom para priorizar intervención.",
      "Parques solares: módulos calientes, sombras o suciedad localizada.",
      "Oil & gas y ductos: recorridos repetibles para comparar períodos.",
    ],
  },
  {
    sector: "Gobierno",
    icon: "landmark",
    examples: [
      "Actualización catastral y detección de obra no declarada.",
      "Planeamiento urbano con base georreferenciada actualizada.",
      "GIS municipal: capas homogéneas para tributación y obras.",
    ],
  },
  {
    sector: "Industria y ambiente",
    icon: "factory",
    examples: [
      "Plantas y refinerías: inspección sin detener línea cuando el protocolo lo permite.",
      "Estudios de impacto: monitoreo de vegetación y cambios temporales.",
      "Gestión forestal y control de incendios con ortomosaicos fechados.",
    ],
  },
];

export const caseStudies = [
  {
    title: "Constructora regional · obra de infraestructura",
    problem:
      "Certificaciones de avance disputadas entre contratista y fiscalización; riesgo de penalidades y demoras en pagos.",
    action:
      "Secuencia fotogramétrica quincenal + ortomosaicos georreferenciados y extracción de métricas de volumen y alineación.",
    result: "Reducción del 18% en tiempo de negociación de certificaciones y acuerdo documentado en 2 reuniones menos por mes.",
  },
  {
    title: "Cantera de áridos · control de stock",
    problem:
      "Inventario de pilas estimado con topografía manual; diferencias recurrentes con clientes industriales.",
    action:
      "Modelo 3D recurrente y protocolo de fechas fijas; informe de volumen con incertidumbre declarada.",
    result: "Conciliación de inventario en −12% de discrepancia promedio vs año anterior (auditoría interna).",
  },
  {
    title: "Agronegocio · campaña de verano",
    problem:
      "Riego y fertilización uniformes; costo de insumo alto sin correlación clara con rinde por ambiente.",
    action:
      "Captura multiespectral + mapas de ambientes de manejo y priorización de visitas de agronomía.",
    result: "Ahorro proyectado del 9% en costo de fertilización focalizado en zonas de respuesta (campo piloto 2.400 ha).",
  },
  {
    title: "Distribuidora eléctrica · línea media tensión",
    problem:
      "Inspecciones en altura costosas y ventanas climáticas cortas; backlog de torres sin priorización clara.",
    action:
      "Inspección técnica con documentación por torre y matriz de severidad para mantenimiento.",
    result: "−35% horas-hombre en inspección de la muestra priorizada vs método tradicional en el mismo tramo.",
  },
];

export const differentials = [
  {
    title: "Precisión de datos",
    text: "Flujos QA/QC y metadatos: sabés qué se midió, cuándo y con qué tolerancia.",
  },
  {
    title: "Reducción de riesgo humano",
    text: "Menos exposición en altura y terreno hostil; más evidencia para HSE y aseguradoras.",
  },
  {
    title: "Ahorro de costos",
    text: "Menos retrabajo, menos insumo mal aplicado y menos paradas innecesarias por datos incompletos.",
  },
  {
    title: "Velocidad de relevamiento",
    text: "Grandes superficies o activos dispersos cubiertos en ventanas cortas con entregables acotados a plazo.",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Relevamiento",
    text: "Definimos objetivo de negocio, KPI y formato de entrega: no salimos a volar sin un acta de alcance.",
  },
  {
    step: 2,
    title: "Captura de datos",
    text: "Vuelo y sensores acordados; control de calidad en campo para evitar sorpresas en el procesamiento.",
  },
  {
    step: 3,
    title: "Procesamiento",
    text: "Ortomosaicos, modelos, índices y capas listas para GIS, obra o agronomía, con trazabilidad.",
  },
  {
    step: 4,
    title: "Entrega de insights",
    text: "Informe ejecutivo + anexos técnicos: qué hacer, dónde y orden de prioridad con impacto estimado.",
  },
];

export const ctaStrong = {
  headline: "Solicitá un diagnóstico sin costo",
  subtext:
    "30 minutos para entender tu operación, el riesgo actual y si tiene sentido económico un relevamiento aéreo. Sin compromiso de compra de equipamiento.",
  buttonLabel: "Coordinar diagnóstico",
  href: "#contacto",
};

export const footerLinks = {
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};
