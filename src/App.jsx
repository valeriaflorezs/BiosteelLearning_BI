import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Database, 
  BarChart3, 
  Settings, 
  Layout, 
  BrainCircuit, 
  PieChart, 
  MessageSquare, 
  Search, 
  ChevronRight, 
  ChevronLeft,
  Home, 
  Layers, 
  FileText, 
  HelpCircle, 
  Mail,
  Menu,
  X, 
  Zap,
  Cpu,
  Globe,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Clock,
  Code,
  Copy,
  AlertTriangle,
  Target,
  TrendingUp,
  Terminal,
  ShieldCheck,
  Link,
  ExternalLink,
  Youtube,
  GraduationCap,
  Users,
  Briefcase
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const copyToClipboard = (text) => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const daxWarning = (
    <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start space-x-3 mt-4">
      <AlertTriangle className="text-amber-600 shrink-0" size={20} />
      <p className="text-[11px] text-amber-800 leading-relaxed">
        <strong>RECORDATORIO IMPORTANTE:</strong> Estas fórmulas son esquemáticas. El código DAX <strong>siempre</strong> cambia según cómo hayas nombrado tus tablas (ej: <code className="bg-amber-100 px-1">Fact_Ventas</code>) y tus columnas. Asegúrate de adaptar los nombres entre corchetes a tu modelo actual.
      </p>
    </div>
  );

  const modules = [
    { 
      id: 1, 
      title: 'Ecosistema Power BI', 
      icon: <Globe size={24} />, 
      desc: 'Más allá de la visualización.',
      content: {
        subtitle: 'Entendiendo los 3 pilares estratégicos',
        details: 'Power BI no es solo una herramienta para hacer gráficos; es un ecosistema de inteligencia de negocios (BI) que permite conectar datos dispersos para convertirlos en historias coherentes e interactivas. Se basa en tres pilares que trabajan en cadena para garantizar la veracidad y automatización de la información corporativa.',
        lessons: [
          { title: 'Power Query (Lenguaje M)', text: 'Es el motor de transformación (ETL). Su función es extraer datos, transformarlos (limpiarlos) y cargarlos en el modelo. Cada paso queda grabado, lo que permite que el informe se actualice solo cuando los datos origen cambian.' },
          { title: 'Motor Tabular (DAX)', text: 'Es el cerebro analítico. Aquí es donde definimos las relaciones entre tablas y escribimos fórmulas inteligentes (DAX) que calculan resultados en tiempo real según los filtros que el usuario aplique.' },
          { title: 'Power BI Service (Nube)', text: 'La plataforma de colaboración. Permite publicar informes, configurar actualizaciones automáticas en la nube y compartir tableros con otros departamentos de Biosteel con total seguridad.' }
        ],
        mentorTip: 'La excelencia en Power BI comienza con datos limpios. Si tu Power Query está bien configurado, el resto del informe será fluido y rápido.'
      }
    },
    { 
      id: 2, 
      title: 'La Interfaz', 
      icon: <Layout size={24} />, 
      desc: 'Tu centro de comando analítico.',
      content: {
        subtitle: 'Dominando las 3 vistas principales',
        details: 'Para ser eficientes, debemos dominar el entorno de trabajo de Power BI Desktop. La interfaz está dividida en tres áreas críticas que representan las fases del desarrollo de un informe profesional.',
        lessons: [
          { title: 'Vista de Informe', text: 'El lienzo donde ocurre la magia visual. Aquí arrastramos campos para crear gráficos, aplicamos filtros y diseñamos la experiencia de usuario final.' },
          { title: 'Vista de Datos', text: 'Permite inspeccionar las tablas cargadas. Es fundamental para verificar que los formatos (moneda, fechas, números) sean correctos antes de empezar a graficar.' },
          { title: 'Vista de Modelo', text: 'La arquitectura técnica. Aquí conectamos las tablas mediante llaves únicas. Un modelo bien conectado es la clave para que los filtros funcionen correctamente en todas las páginas.' }
        ],
        mentorTip: 'Usa el panel de selección y capas para organizar tus objetos visuales; un informe ordenado por detrás es más fácil de mantener.'
      }
    },
    { 
      id: 3, 
      title: 'Conexión de Datos', 
      icon: <Database size={24} />, 
      desc: 'Fuentes y orígenes confiables.',
      content: {
        subtitle: 'Estrategias de conexión y actualización',
        details: 'Biosteel maneja datos en diversas plataformas. Aprender a elegir el conector adecuado determina si tu informe será estático o una herramienta de monitoreo en tiempo real.',
        lessons: [
          { title: 'Archivos Locales (Excel/CSV)', text: 'Conexión básica a hojas de cálculo. Ideal para presupuestos anuales o metas que no cambian diariamente.' },
          { title: 'SharePoint y OneDrive', text: 'La conexión recomendada para archivos compartidos. Permite la actualización automática en la nube sin necesidad de tener tu PC encendida.' },
          { title: 'Conexión Web y APIs', text: 'Para importar datos vivos, como tasas de cambio o indicadores económicos externos que impactan la operación de Biosteel.' }
        ],
        mentorTip: 'Evita conectar archivos desde tu carpeta "Documentos" personal; prefiere siempre carpetas corporativas en la nube para asegurar la continuidad del reporte.'
      }
    },
    { 
      id: 4, 
      title: 'Transformación (ETL)', 
      icon: <Settings size={24} />, 
      desc: 'Adiós limpieza manual en Excel.',
      content: {
        subtitle: 'Limpieza y Estructuración Proyectiva',
        details: 'El proceso ETL (Extract, Transform, Load) es donde realmente ahorramos tiempo. En lugar de limpiar un reporte cada mes, enseñamos a Power BI a hacerlo por nosotros mediante pasos lógicos replicables.',
        lessons: [
          { title: 'Pasos Aplicados', text: 'Cada acción (quitar nulos, cambiar tipo de dato) genera una línea de código M. Si el archivo origen cambia, Power BI repite estos pasos en milisegundos.' },
          { title: 'Combinar y Anexar', text: 'Permite unir tablas lateralmente (como un buscarv masivo) o verticalmente (apilar meses de ventas) de forma totalmente automatizada.' },
          { title: 'Anulación de Dinamización', text: 'Convierte reportes de "formato humano" (columnas por mes) a "formato máquina", permitiendo análisis temporales potentes.' }
        ],
        mentorTip: 'Intenta realizar todas las transformaciones necesarias en Power Query antes de cargar los datos al modelo para optimizar el rendimiento.'
      }
    },
    { 
      id: 5, 
      title: 'Modelado de Datos', 
      icon: <Layers size={24} />, 
      desc: 'La arquitectura del éxito.',
      content: {
        subtitle: 'Diseño Eficiente: El Esquema en Estrella',
        details: 'Un modelo de datos desordenado genera errores en los cálculos. La metodología estándar de la industria es el Esquema en Estrella, que separa los datos numéricos de los datos descriptivos.',
        lessons: [
          { title: 'Tablas de Hechos (Fact)', text: 'Contienen los eventos del negocio: ventas, facturas, movimientos de almacén. Son tablas largas con muchos números.' },
          { title: 'Tablas de Dimensiones (Dim)', text: 'Contienen los descriptores: lista de productos, lista de clientes, calendario. Son tablas cortas y únicas.' },
          { title: 'Relaciones y Cardinalidad', text: 'Conectamos las dimensiones con los hechos mediante relaciones 1 a muchos (1:*). Esto garantiza que al filtrar un cliente, veamos todas sus ventas asociadas.' }
        ],
        mentorTip: 'Nunca relaciones dos tablas de hechos directamente; usa siempre una dimensión intermedia para mantener la integridad del dato.'
      }
    },
    { 
      id: 6, 
      title: 'DAX Avanzado', 
      icon: <BrainCircuit size={24} />, 
      desc: 'El lenguaje de la inteligencia.',
      content: {
        subtitle: 'Lógica Analítica y Contexto',
        details: 'DAX (Data Analysis Expressions) es lo que separa a un usuario básico de un experto. No son simples fórmulas de Excel; son expresiones que entienden el contexto de lo que el usuario está viendo.',
        lessons: [
          { title: 'Medidas vs Columnas', text: 'Las columnas calculadas ocupan memoria; las medidas se calculan al vuelo y son mucho más eficientes para el análisis dinámico.' },
          { title: 'Función CALCULATE', text: 'La función más importante de Power BI. Permite modificar filtros: "Dame la suma de ventas, pero solo para el departamento de Innovación".' },
          { title: 'Inteligencia de Tiempo', text: 'Funciones poderosas como SAMEPERIODLASTYEAR que nos permiten comparar el rendimiento actual contra el año pasado en una sola línea.' }
        ],
        mentorTip: 'Divide y vencerás: crea medidas pequeñas y úsalas dentro de medidas más grandes para que tu código sea fácil de leer.'
      }
    },
    { 
      id: 7, 
      title: 'Visualizaciones', 
      icon: <BarChart3 size={24} />, 
      desc: 'Gráficos de alto impacto visual.',
      content: {
        subtitle: 'Principios de Claridad Visual',
        details: 'El objetivo de un gráfico es reducir la carga cognitiva del usuario. Debemos pasar del "tengo datos" al "tengo información lista para decidir".',
        lessons: [
          { title: 'Menos es Más', text: 'Evita el desorden. Si un gráfico no aporta una respuesta directa a una pregunta de negocio, elimínalo.' },
          { title: 'Formato Condicional', text: 'Usa el color con propósito. Si el margen cae por debajo del 10%, el número debe ponerse rojo automáticamente para alertar al usuario.' },
          { title: 'Objetos Visuales de IA', text: 'Aprovecha el "Esquema Jerárquico" o el "Narrativo Inteligente" para que Power BI explique los datos por ti.' }
        ],
        mentorTip: 'Mantén los títulos de tus gráficos simples y directos, por ejemplo: "Tendencia de Ventas Mensuales".'
      }
    },
    { 
      id: 8, 
      title: 'Bases Estadísticas', 
      icon: <PieChart size={24} />, 
      desc: 'Elegir el gráfico correcto siempre.',
      content: {
        subtitle: 'Categorización de Datos para Análisis',
        details: 'Para elegir el visual perfecto, primero debemos entender qué tipo de dato tenemos. No todo se puede (ni se debe) mostrar en una gráfica de barras.',
        lessons: [
          { title: 'Variables Cualitativas', text: 'Nominales (Sucursales, Productos) y Ordinales (Niveles de satisfacción). Se analizan mejor con barras horizontales o treemaps.' },
          { title: 'Variables Cuantitativas', text: 'Discretas (Unidades vendidas) y Continuas (Ingresos, Gastos). Se analizan con líneas de tendencia o histogramas.' },
          { title: 'Análisis de Distribución', text: 'Entender no solo el promedio, sino la dispersión de los datos para detectar anomalías en los procesos de Biosteel.' }
        ],
        mentorTip: 'Si vas a comparar más de 7 categorías, usa barras horizontales en lugar de verticales; el texto de las etiquetas será más legible.'
      }
    },
    { 
      id: 9, 
      title: 'Storytelling', 
      icon: <MessageSquare size={24} />, 
      desc: 'Historias que mueven datos.',
      content: {
        subtitle: 'La Narrativa del Dato',
        details: 'Un reporte es una historia. Debe tener un inicio (resumen macro), un nudo (comparativas y tendencias) y un desenlace (detalles accionables).',
        lessons: [
          { title: 'Lectura en Z', text: 'Diseña tu página considerando que el ojo humano lee de izquierda a derecha y de arriba a abajo. Lo más importante va arriba a la izquierda.' },
          { title: 'Contexto de Valor', text: 'Un número solo es un dato; un número comparado contra una meta o el año anterior es una decisión.' },
          { title: 'Llamado a la Acción', text: 'El informe debe responder siempre a la pregunta: "¿Y ahora qué hacemos?". Facilita el hallazgo del problema.' }
        ],
        mentorTip: 'Usa marcadores para crear "tours guiados" dentro de tu dashboard, llevando al usuario por los KPIs más importantes.'
      }
    },
    { 
      id: 10, 
      title: 'UX / UI Design', 
      icon: <Zap size={24} />, 
      desc: 'Experiencia de usuario profesional.',
      content: {
        subtitle: 'Interfaz para la Toma de Decisiones',
        details: 'La experiencia de usuario (UX) asegura que el dashboard sea fácil de usar. El diseño visual (UI) asegura que sea profesional y coherente con la identidad de Biosteel.',
        lessons: [
          { title: 'Consistencia de Marca', text: 'Utiliza la paleta de colores oficial de Biosteel. El azul corporativo transmite confianza y seriedad en los datos financieros.' },
          { title: 'Espacios en Blanco', text: 'No satures el lienzo. El "aire" entre gráficos ayuda a que el cerebro no se fatigue y pueda procesar la información clave.' },
          { title: 'Navegación Intuitiva', text: 'Crea menús laterales o superiores que permitan al usuario moverse entre departamentos sin perderse.' }
        ],
        mentorTip: 'Diseña pensando en el usuario que menos sabe de tecnología; si ellos pueden usarlo, todos podrán.'
      }
    },
  ];

  const quickGuides = [
    {
      id: 'g1',
      title: 'Guía 1: Conectar y Transformar Excel',
      time: '15 min',
      category: 'Power Query',
      steps: [
        'Abrir Power BI Desktop',
        'Inicio → Obtener datos → Excel',
        'Seleccionar hojas o tablas necesarias',
        'Clic en "Transformar datos" (Obligatorio)',
        'Limpiar: Eliminar columnas vacías, filtrar nulos y usar primera fila como encabezado'
      ],
      tip: 'Si tus datos están en una carpeta que crece cada mes, usa el conector "Carpeta" para unirlos todos automáticamente.',
      code: null
    },
    {
      id: 'g2',
      title: 'Guía 2: Crear Relaciones (Modelado)',
      time: '10 min',
      category: 'Modelado',
      steps: [
        'Cambiar a la Vista de Modelo',
        'Identificar Llave Primaria (Tabla Dimensión)',
        'Identificar Llave Foránea (Tabla de Hechos)',
        'Arrastrar columna de Dimensión hacia Hechos',
        'Verificar relación 1 a muchos (1:*)'
      ],
      tip: 'Mantén las tablas de dimensiones arriba y las de hechos abajo para una lectura visual clara del modelo.',
      code: null
    },
    {
      id: 'g3',
      title: 'Guía 3: Medidas DAX Esenciales',
      time: '20 min',
      category: 'DAX',
      steps: [
        'Crear una Tabla de Medidas específica',
        'Nueva Medida → Ingresar fórmula',
        'Asignar formato (Moneda, %, etc.)',
        'Probar en un objeto visual de Tarjeta'
      ],
      tip: 'Usa nombres claros para tus medidas. Ejemplo: [Ventas Totales] en lugar de [Medida 1].',
      code: 'Total_Ventas = SUM(Fact_Ventas[Ingresos])\nTotal_Costos = SUM(Fact_Ventas[Costos])\nMargen_Bruto = [Total_Ventas] - [Total_Costos]\n%_Margen = DIVIDE([Margen_Bruto], [Total_Ventas], 0)'
    },
    {
      id: 'g4',
      title: 'Guía 4: Inteligencia de Tiempo',
      time: '15 min',
      category: 'DAX Avanzado',
      steps: [
        'Asegurar tener una tabla Dim_Calendario relacionada',
        'Usar SAMEPERIODLASTYEAR para comparativas anuales',
        'Usar TOTALMTD para acumulados mensuales',
        'Calcular variaciones porcentuales'
      ],
      tip: 'La inteligencia de tiempo requiere que la tabla Calendario tenga fechas continuas sin saltos.',
      code: 'Ventas_LY = CALCULATE([Total_Ventas], SAMEPERIODLASTYEAR(Dim_Calendario[Fecha]))\nVentas_MTD = TOTALMTD([Total_Ventas], Dim_Calendario[Fecha])\nVar_%_Ventas = DIVIDE([Total_Ventas] - [Ventas_LY], [Ventas_LY], 0)'
    },
    {
      id: 'g5',
      title: 'Guía 5: Visualizaciones Efectivas',
      time: '12 min',
      category: 'Visualización',
      steps: [
        'Definir la pregunta de negocio',
        'Seleccionar objeto visual adecuado',
        'Configurar ejes y leyendas',
        'Activar etiquetas de datos'
      ],
      tip: 'Evita los gráficos 3D y las sombras excesivas; distraen del dato real.',
      code: null
    },
    {
      id: 'g6',
      title: 'Guía 6: Formato Profesional',
      time: '10 min',
      category: 'Diseño',
      steps: [
        'Alinear objetos visuales perfectamente',
        'Aplicar paleta de colores corporativa',
        'Configurar títulos dinámicos',
        'Añadir logo de Biosteel'
      ],
      tip: 'Usa el pincel de formato para copiar estilos rápidamente de un gráfico a otro.',
      code: null
    }
  ];

  const departmentExercises = [
    {
      id: 'ex1',
      title: 'Ejercicio Facturación: Ventas Mensuales',
      desc: 'Dashboard de ingresos vs presupuesto comercial.',
      objective: 'Visualizar el cumplimiento de metas y Pareto de clientes.',
      kpis: ['Ventas Totales', '% Cumplimiento', 'Ticket Promedio'],
      code: 'Ventas_Reales = SUM(Fact_Facturacion[Monto])\nCumplimiento_% = DIVIDE([Ventas_Reales], [Meta_Presupuesto], 0)'
    },
    {
      id: 'ex2',
      title: 'Ejercicio Contabilidad: Análisis de Gastos',
      desc: 'Seguimiento de costos por centro de costo.',
      objective: 'Optimizar el presupuesto operativo y detectar desviaciones.',
      kpis: ['Total Gastos', 'Ejecución Presupuestal', 'Varianza'],
      code: 'Ejecucion_% = DIVIDE([Gasto_Actual], [Presupuesto_Asignado], 0)\nDesviacion = [Presupuesto_Asignado] - [Gasto_Actual]'
    },
    {
      id: 'ex3',
      title: 'Ejercicio Innovación: Seguimiento de Proyectos',
      desc: 'Control de hitos y cronogramas.',
      objective: 'Asegurar el cumplimiento de tiempos en proyectos estratégicos.',
      kpis: ['% Avance Global', 'Hitos Completados', 'Proyectos Críticos'],
      code: 'Avance_Global = AVERAGE(Fact_Proyectos[%_Progreso])\nHitos_Vencidos = CALCULATE(COUNT(Fact_Hitos[ID]), Fact_Hitos[Estado] = "Retrasado")'
    },
    {
      id: 'ex4',
      title: 'Ejercicio Gestión Humana: Nómina y Rotación',
      desc: 'Análisis demográfico y de costos de personal.',
      objective: 'Monitorear la rotación y el crecimiento de la planta.',
      kpis: ['Headcount Actual', '% Rotación', 'Costo de Nómina'],
      code: 'Indice_Rotacion = DIVIDE([Bajas_Mes], [Promedio_Empleados], 0)\nCostos_Cargas = SUM(Fact_Nomina[Cargas_Sociales])'
    },
    {
      id: 'ex5',
      title: 'Ejercicio Almacén: Control de Inventario',
      desc: 'Stock valorizado y rotación de productos.',
      objective: 'Prevenir quiebres de stock y sobre-stock.',
      kpis: ['Stock Valorizado', 'Días de Inventario', 'Items < Mínimo'],
      code: 'Valor_Inventario = SUMX(Fact_Inv, Fact_Inv[Cantidad] * RELATED(Dim_Prod[Costo]))\nDias_Stock = DIVIDE([Stock_Actual], [Promedio_Venta_Diaria], 0)'
    }
  ];

  const externalLinks = [
    {
      category: "Rutas Oficiales (Microsoft Learn)",
      icon: <ShieldCheck className="text-blue-600" size={24} />,
      desc: "El estándar de oro porque te prepara para certificaciones oficiales. Es interactivo y totalmente gratuito.",
      items: [
        { label: "Introducción a Power BI Desktop", detail: "Ideal para descargar la herramienta y hacer tu primer reporte.", url: "https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-getting-started" },
        { label: "Modelado de datos en Power BI", detail: "Donde aprendes a organizar la información y crear relaciones.", url: "https://learn.microsoft.com/es-es/training/modules/model-data-power-bi/" },
        { label: "Conceptos básicos de DAX", detail: "Para aprender a hacer fórmulas y cálculos.", url: "https://learn.microsoft.com/es-es/training/modules/create-measures-dax-power-bi/" },
        { label: "Ruta completa Power Platform", detail: "Visión integral de Power BI dentro del ecosistema Microsoft.", url: "https://learn.microsoft.com/es-es/training/powerplatform/power-bi" }
      ]
    },
    {
      category: "Cursos Completos en YouTube",
      icon: <Youtube className="text-red-600" size={24} />,
      desc: "Estos canales ofrecen listas de reproducción que funcionan como cursos estructurados de varias horas.",
      items: [
        { label: "datdata - Curso Power BI (2025)", detail: "Un video de más de 2 horas que cubre desde la instalación hasta el dashboard final.", url: "https://www.youtube.com/watch?v=vufMFnWpINo" },
        { label: "El Tío Tech - Curso para Principiantes", detail: "Muy didáctico, ideal si vienes de usar mucho Excel.", url: "https://www.youtube.com/@ElTioTech/playlists" },
        { label: "Píldoras BI", detail: "Tutoriales cortos y específicos para resolver problemas puntuales de diseño y DAX.", url: "https://www.youtube.com/@PildorasBI/videos" },
        { label: "Power BI sin complicaciones", detail: "Conceptos claros y prácticos para el día a día.", url: "https://www.youtube.com/@PowerBISinComplicaciones" }
      ]
    },
    {
      category: "Plataformas Académicas",
      icon: <GraduationCap className="text-emerald-600" size={24} />,
      desc: "Páginas que ofrecen cursos estructurados con opción gratuita (modo auditoría).",
      items: [
        { label: "Edutin Academy - BI con Power BI", detail: "Muy completo (120h aprox) con opción de certificado.", url: "https://edutin.com/curso-de-power-bi" },
        { label: "edX - Introducción a Power BI", detail: "Cursos universitarios gratis seleccionando 'Audit course'.", url: "https://www.edx.org/es/learn/power-bi" },
        { label: "Coursera - Power BI en Español", detail: "Búsqueda directa de los mejores cursos en nuestra lengua.", url: "https://www.coursera.org/search?query=power%20bi&language=Spanish" }
      ]
    },
    {
      category: "Comunidades y Blogs",
      icon: <Users className="text-orange-600" size={24} />,
      desc: "Espacios para resolver dudas y estar al día con las novedades y trucos avanzados.",
      items: [
        { label: "Comunidad Fabric (Microsoft)", detail: "El espacio oficial de Microsoft para preguntar en español.", url: "https://community.fabric.microsoft.com/t5/Spanish-Community/ct-p/Spanish_Community" },
        { label: "TodoBI", detail: "Blog en español con guías paso a paso sobre funciones avanzadas.", url: "https://todobi.com/" },
        { label: "Santiago Cuervo - Blog DAX", detail: "Excelente recurso para profundizar en lógica y modelado.", url: "https://www.santiagocuervo.com/blog" }
      ]
    }
  ];

  const glossary = [
    { term: 'DAX', definition: 'Data Analysis Expressions - Lenguaje de fórmulas de Power BI para cálculos complejos.' },
    { term: 'ETL', definition: 'Extract, Transform, Load - Proceso de extraer, limpiar y cargar los datos.' },
    { term: 'KPI', definition: 'Key Performance Indicator - Indicador clave para medir el éxito de un proceso de negocio.' },
    { term: 'M Language', definition: 'Lenguaje funcional utilizado por Power Query para las transformaciones de datos.' },
    { term: 'Medida', definition: 'Cálculo dinámico que se evalúa según el contexto del filtro en el informe y no ocupa espacio en disco.' },
    { term: 'Modelo Semántico', definition: 'Estructura de datos que incluye tablas, relaciones, jerarquías y lógica de negocio.' },
    { term: 'Power Query', definition: 'Motor de transformación y preparación de datos integrado en Power BI y Excel.' },
    { term: 'RLS', definition: 'Row-Level Security - Seguridad a nivel de fila que restringe el acceso a datos según el usuario.' },
    { term: 'Tabla de Hechos', definition: 'Tabla que contiene las transacciones o métricas cuantitativas (ej: Ventas, Despachos).' },
    { term: 'Tabla de Dimensiones', definition: 'Tabla maestra con atributos descriptivos para filtrar (ej: Clientes, Productos, Calendario).' },
    { term: 'Tooltip', definition: 'Ventana de información emergente que aparece al pasar el cursor sobre un punto de datos.' },
    { term: 'YoY', definition: 'Year over Year - Comparación de una métrica contra el mismo periodo del año anterior.' },
    { term: 'MoM', definition: 'Month over Month - Comparación de una métrica contra el mes inmediatamente anterior.' },
    { term: 'Star Schema', definition: 'Esquema en Estrella - Modelo óptimo donde una tabla de hechos central se rodea de dimensiones.' },
    { term: 'Drill-through', definition: 'Capacidad de navegar desde un dato resumido hacia una página de detalle micro.' },
    { term: 'DirectQuery', definition: 'Modo de conexión que consulta la fuente de datos en tiempo real sin importar los datos al modelo.' },
    { term: 'Modo Import', definition: 'Carga los datos en la memoria de Power BI (caché) para obtener el máximo rendimiento analítico.' },
    { term: 'Cardinalidad', definition: 'Naturaleza de la relación entre dos tablas (Uno a Varios 1:*, Uno a Uno 1:1, Varios a Varios *:*).' },
    { term: 'Gateway', definition: 'Puerta de enlace necesaria para que el servicio de Power BI acceda a datos locales (on-premises).' },
    { term: 'Bookmark', definition: 'Marcador que guarda el estado de filtros y visibilidad de una página para navegación o storytelling.' },
    { term: 'Contexto de Filtro', definition: 'El conjunto de filtros aplicados a un cálculo en el momento de su ejecución.' },
    { term: 'Columna Calculada', definition: 'Columna nueva creada con DAX que se calcula fila a fila y se almacena en el modelo.' },
    { term: 'Jerarquía', definition: 'Niveles lógicos de datos que permiten el "Drill-down" (ej: Año > Trimestre > Mes > Día).' },
    { term: 'Dashboard', definition: 'En el servicio de Power BI, es un lienzo de una página que resume los KPIs más importantes de varios informes.' },
    { term: 'Sincronizar segmentadores', definition: 'Función que permite que un filtro aplicado en una página afecte automáticamente a otras.' }
  ];

  const filteredGlossary = glossary.sort((a, b) => a.term.localeCompare(b.term)).filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const NavItem = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => { setActiveTab(id); setSelectedModule(null); setSelectedResource(null); setIsMenuOpen(false); }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${
        activeTab === id ? 'bg-blue-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'
      }`}
    >
      <Icon size={16} />
      <span>{label}</span>
    </button>
  );

  const navigateModule = (direction) => {
    if (!selectedModule) return;
    const currentIndex = modules.findIndex(m => m.id === selectedModule.id);
    let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    
    if (nextIndex >= 0 && nextIndex < modules.length) {
      setSelectedModule(modules[nextIndex]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-blue-100" style={{ backgroundColor: '#F8FAFC' }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => {setActiveTab('inicio'); setSelectedModule(null);}}>
            <div className="bg-blue-900 p-2 rounded-xl shadow-lg shadow-blue-900/20">
              <BarChart3 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-blue-950 leading-none">BIOSTEEL</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-blue-600">Learning Hub</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <NavItem id="inicio" label="Inicio" icon={Home} />
            <NavItem id="modulos" label="Lecciones" icon={BookOpen} />
            <NavItem id="recursos" label="Recursos +" icon={Zap} />
            <NavItem id="enlaces" label="Comunidad" icon={Link} />
            <NavItem id="glosario" label="Glosario" icon={HelpCircle} />
            <NavItem id="contacto" label="Soporte" icon={Mail} />
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-600">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex flex-col space-y-2 animate-in slide-in-from-top">
          <NavItem id="inicio" label="Inicio" icon={Home} />
          <NavItem id="modulos" label="Lecciones" icon={BookOpen} />
          <NavItem id="recursos" label="Recursos +" icon={Zap} />
          <NavItem id="enlaces" label="Comunidad" icon={Link} />
          <NavItem id="glosario" label="Glosario" icon={HelpCircle} />
          <NavItem id="contacto" label="Soporte" icon={Mail} />
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {activeTab === 'inicio' && (
          <div className="py-20 animate-in fade-in duration-700">
             <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                   <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                      <ShieldCheck size={16} />
                      <span className="text-xs font-black uppercase tracking-widest">Capacitación Oficial</span>
                   </div>
                   <h2 className="text-6xl font-black text-blue-950 leading-tight">
                      Domina tus Datos, <span className="text-blue-600">Transforma</span> Biosteel
                   </h2>
                   <p className="text-xl text-slate-600 leading-relaxed">
                      De lo básico a la excelencia. Aprende a crear informes automatizados, dinámicos e impactantes que impulsen la toma de decisiones en tu departamento.
                   </p>
                   <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={() => setActiveTab('modulos')}
                        className="px-8 py-4 bg-blue-900 text-white font-bold rounded-2xl shadow-xl shadow-blue-900/30 hover:-translate-y-1 transition-all flex items-center space-x-3"
                      >
                         <span>Iniciar Curso Completo</span>
                         <ChevronRight size={20} />
                      </button>
                      <button 
                        onClick={() => setActiveTab('enlaces')}
                        className="px-8 py-4 bg-white text-blue-900 border-2 border-blue-900 font-bold rounded-2xl hover:bg-slate-50 transition-all"
                      >
                         Comunidad y Enlaces
                      </button>
                   </div>
                </div>
                <div className="relative">
                   <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-slate-100 transform rotate-2 hover:rotate-0 transition-all duration-500">
                      <div className="flex justify-between items-center mb-8">
                         <div className="flex space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                         </div>
                         <div className="text-[10px] font-mono text-slate-300">MASTER_DASHBOARD.PBIX</div>
                      </div>
                      <div className="space-y-6">
                         <div className="h-4 bg-slate-100 rounded-full w-1/3"></div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="h-32 bg-blue-50 rounded-3xl border border-blue-100 flex flex-col items-center justify-center p-4">
                               <TrendingUp className="text-blue-500 mb-2" size={32} />
                               <div className="w-1/2 h-2 bg-blue-200 rounded-full"></div>
                            </div>
                            <div className="h-32 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center justify-center p-4">
                               <PieChart className="text-slate-400 mb-2" size={32} />
                               <div className="w-1/2 h-2 bg-slate-200 rounded-full"></div>
                            </div>
                         </div>
                         <div className="h-20 bg-blue-900 rounded-3xl p-4 flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-full bg-white/20"></div>
                            <div className="flex-1 space-y-2">
                               <div className="h-2 bg-white/30 rounded-full w-3/4"></div>
                               <div className="h-2 bg-white/10 rounded-full w-1/2"></div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'modulos' && (
          <div className="py-16 animate-in slide-in-from-bottom duration-500">
            {!selectedModule ? (
              <>
                <div className="mb-12">
                   <h2 className="text-4xl font-black text-blue-950 mb-4">Programa de Formación</h2>
                   <p className="text-slate-600 max-w-2xl">Diez niveles estratégicos para convertirte en un usuario experto de Power BI.</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {modules.map(m => (
                    <div 
                      key={m.id}
                      onClick={() => setSelectedModule(m)}
                      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
                    >
                      <div className="w-14 h-14 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-all">
                        {m.icon}
                      </div>
                      <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">Módulo {m.id}</p>
                      <h3 className="font-bold text-blue-950 mb-2 leading-tight">{m.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="animate-in slide-in-from-right duration-300">
                 <button onClick={() => setSelectedModule(null)} className="flex items-center space-x-2 text-blue-600 font-bold mb-10 hover:text-blue-800 transition-colors">
                    <ArrowLeft size={20} />
                    <span>Volver al Programa</span>
                 </button>

                 <div className="bg-white rounded-[48px] shadow-2xl border border-slate-100 overflow-hidden mb-10">
                    <div className="bg-blue-950 p-12 md:p-20 text-white relative">
                       <div className="relative z-10">
                          <div className="flex items-center space-x-4 mb-8">
                             <div className="p-4 bg-white/10 rounded-3xl backdrop-blur-md">{selectedModule.icon}</div>
                             <span className="px-4 py-1 bg-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full">Contenido Oficial</span>
                          </div>
                          <h2 className="text-5xl font-black mb-6">{selectedModule.title}</h2>
                          <p className="text-blue-100 text-xl max-w-3xl leading-relaxed">{selectedModule.content.subtitle}</p>
                       </div>
                    </div>

                    <div className="p-8 md:p-20 grid lg:grid-cols-3 gap-20">
                       <div className="lg:col-span-1 space-y-10">
                          <div>
                             <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Material Explicativo</h4>
                             <p className="text-slate-600 leading-relaxed text-lg border-l-4 border-blue-600 pl-6 italic">
                                {selectedModule.content.details}
                             </p>
                          </div>
                          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                             <h5 className="flex items-center text-blue-900 font-black text-sm mb-4">
                                <Lightbulb className="mr-3 text-yellow-500" size={20} />
                                Tip de Mentor
                             </h5>
                             <p className="text-sm text-blue-700 leading-relaxed">
                                {selectedModule.content.mentorTip}
                             </p>
                          </div>
                       </div>

                       <div className="lg:col-span-2 space-y-12">
                          <div>
                             <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-10">Conceptos Clave</h4>
                             <div className="space-y-6">
                                {selectedModule.content.lessons.map((lesson, idx) => (
                                   <div key={idx} className="flex items-start space-x-6 p-6 rounded-3xl hover:bg-slate-50 transition-all">
                                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs shrink-0">{idx + 1}</div>
                                      <div>
                                         <h6 className="font-bold text-blue-950 mb-2 text-lg">{lesson.title}</h6>
                                         <p className="text-slate-500 leading-relaxed">{lesson.text}</p>
                                      </div>
                                   </div>
                                ))}
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Module Navigation Footer */}
                 <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-md">
                    <button 
                      onClick={() => navigateModule('prev')}
                      disabled={selectedModule.id === 1}
                      className={`flex items-center space-x-3 px-6 py-3 rounded-2xl font-bold transition-all ${
                        selectedModule.id === 1 
                        ? 'opacity-20 cursor-not-allowed text-slate-400' 
                        : 'bg-slate-50 text-blue-900 hover:bg-slate-100'
                      }`}
                    >
                      <ChevronLeft size={20} />
                      <span>Lección Anterior</span>
                    </button>

                    <div className="hidden md:flex space-x-2">
                       {modules.map(m => (
                          <div 
                            key={m.id} 
                            className={`w-2 h-2 rounded-full transition-all ${m.id === selectedModule.id ? 'w-8 bg-blue-600' : 'bg-slate-200'}`}
                          />
                       ))}
                    </div>

                    <button 
                      onClick={() => navigateModule('next')}
                      disabled={selectedModule.id === 10}
                      className={`flex items-center space-x-3 px-6 py-3 rounded-2xl font-bold transition-all ${
                        selectedModule.id === 10 
                        ? 'opacity-20 cursor-not-allowed text-slate-400' 
                        : 'bg-blue-900 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-800'
                      }`}
                    >
                      <span>{selectedModule.id === 10 ? 'Finalizado' : 'Siguiente Lección'}</span>
                      <ChevronRight size={20} />
                    </button>
                 </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'recursos' && (
          <div className="py-16 animate-in fade-in duration-500">
             {!selectedResource ? (
               <>
                 <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-blue-950 mb-4">Biblioteca de Excelencia</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">Guías rápidas de una página y ejercicios por departamento para aplicar el conocimiento en Biosteel.</p>
                 </div>

                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {quickGuides.map(guide => (
                       <div 
                         key={guide.id} 
                         onClick={() => setSelectedResource({...guide, isGuide: true})}
                         className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group"
                       >
                          <div className="flex justify-between items-start mb-10">
                             <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl group-hover:bg-blue-900 group-hover:text-white transition-all">
                                <FileText size={24} />
                             </div>
                             <span className="text-[10px] font-black bg-slate-100 px-3 py-1 rounded-full text-slate-400 uppercase tracking-widest">{guide.category}</span>
                          </div>
                          <h4 className="text-xl font-bold text-blue-950 mb-4 group-hover:text-blue-600 transition-colors">{guide.title}</h4>
                          <div className="flex items-center text-blue-600 font-bold text-sm">
                             Abrir Guía <ChevronRight size={16} className="ml-1" />
                          </div>
                       </div>
                    ))}
                 </div>

                 <h3 className="text-3xl font-black text-blue-950 mb-10 border-l-4 border-blue-600 pl-6">Ejercicios por Departamento</h3>
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {departmentExercises.map(ex => (
                       <div 
                         key={ex.id} 
                         onClick={() => setSelectedResource({...ex, isGuide: false, category: 'Práctica'})}
                         className="bg-blue-950 text-white p-10 rounded-[48px] shadow-xl hover:scale-[1.02] transition-all cursor-pointer group"
                       >
                          <Target className="text-blue-400 mb-6" size={32} />
                          <h4 className="font-bold text-xl mb-4">{ex.title}</h4>
                          <p className="text-blue-200 text-sm mb-8 opacity-80 leading-relaxed">{ex.desc}</p>
                          <div className="inline-flex items-center text-xs font-black uppercase tracking-widest text-white bg-white/10 px-4 py-2 rounded-full">
                             Ver Desafío
                          </div>
                       </div>
                    ))}
                 </div>
               </>
             ) : (
               <div className="animate-in slide-in-from-bottom duration-300">
                  <button onClick={() => setSelectedResource(null)} className="flex items-center space-x-2 text-blue-600 font-bold mb-10">
                    <ArrowLeft size={20} />
                    <span>Volver a Recursos</span>
                  </button>

                  <div className="bg-white rounded-[48px] shadow-2xl overflow-hidden border border-slate-100">
                     <div className="grid md:grid-cols-12">
                        <div className="md:col-span-4 bg-slate-50 p-12 border-r border-slate-100">
                           <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4 block">{selectedResource.category}</span>
                           <h2 className="text-3xl font-black text-blue-950 mb-6">{selectedResource.title}</h2>
                           
                           <div className="bg-white p-6 rounded-3xl shadow-sm mb-8">
                              <h6 className="flex items-center text-blue-900 font-bold text-xs mb-4 uppercase tracking-widest">
                                 <Lightbulb className="mr-2 text-yellow-500" size={16} /> Objetivo
                              </h6>
                              <p className="text-xs text-slate-500 leading-relaxed italic">"{selectedResource.objective || selectedResource.tip}"</p>
                           </div>

                           {selectedResource.kpis && (
                              <div className="space-y-4">
                                 <h6 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">KPIs Sugeridos</h6>
                                 <div className="flex flex-wrap gap-2">
                                    {selectedResource.kpis.map((k, i) => (
                                       <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold">
                                          {k}
                                       </span>
                                    ))}
                                 </div>
                              </div>
                           )}
                        </div>

                        <div className="md:col-span-8 p-12">
                           {selectedResource.steps ? (
                              <div className="mb-12">
                                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Ruta de Ejecución</h4>
                                 <div className="space-y-6">
                                    {selectedResource.steps.map((step, idx) => (
                                       <div key={idx} className="flex items-center space-x-6 group">
                                          <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs shrink-0">{idx + 1}</div>
                                          <p className="text-slate-700 font-bold">{step}</p>
                                       </div>
                                    ))}
                                 </div>
                              </div>
                           ) : (
                              <div className="mb-12">
                                 <h4 className="text-lg font-bold text-blue-950 mb-4">Descripción del Desafío</h4>
                                 <p className="text-slate-600 leading-relaxed">{selectedResource.desc}</p>
                              </div>
                           )}

                           {selectedResource.code && (
                              <div className="space-y-4 pt-12 border-t border-slate-100">
                                 <div className="flex justify-between items-center">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                                       <Terminal className="mr-2 text-blue-600" size={16} /> Lógica DAX Recomendada
                                    </h4>
                                    <button onClick={() => copyToClipboard(selectedResource.code)} className="text-blue-600 text-xs font-bold hover:underline">
                                       {copyFeedback ? '¡Copiado!' : 'Copiar código'}
                                    </button>
                                 </div>
                                 <div className="bg-slate-900 rounded-3xl p-8 shadow-inner overflow-x-auto">
                                    <pre className="text-blue-300 font-mono text-sm leading-relaxed">{selectedResource.code}</pre>
                                 </div>
                                 {daxWarning}
                              </div>
                           )}
                        </div>
                     </div>
                  </div>
               </div>
             )}
          </div>
        )}

        {activeTab === 'enlaces' && (
          <div className="py-16 animate-in fade-in duration-500">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-black text-blue-950 mb-4">Comunidad y Recursos Externos</h2>
               <p className="text-slate-600 max-w-2xl mx-auto">Enlaces oficiales seleccionados para profundizar en tu aprendizaje y prepararte para retos avanzados.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
              {externalLinks.map((section, idx) => (
                <div key={idx} className="bg-white rounded-[40px] p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-slate-50 rounded-3xl">{section.icon}</div>
                    <div>
                      <h3 className="text-xl font-black text-blue-950 leading-none">{section.category}</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Nivel Recomendado</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-8 leading-relaxed italic border-l-4 border-slate-100 pl-4">{section.desc}</p>
                  
                  <div className="space-y-4">
                    {section.items.map((item, i) => (
                      <a 
                        key={i} 
                        href={item.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block group p-4 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50 transition-all cursor-pointer"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-bold text-blue-900 group-hover:text-blue-700">{item.label}</h5>
                            <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
                          </div>
                          <ExternalLink size={16} className="text-slate-300 group-hover:text-blue-400 mt-1" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 bg-blue-900 rounded-[48px] p-10 md:p-20 text-white text-center relative overflow-hidden">
              <div className="relative z-10 max-w-3xl mx-auto">
                <Briefcase size={48} className="mx-auto mb-8 text-blue-300" />
                <h3 className="text-3xl font-black mb-6">Aprende con tus Datos</h3>
                <p className="text-blue-100 text-lg leading-relaxed mb-10">
                  La mejor manera de aprender es enfrentándose a la información real de <strong>Biosteel de Colombia SA</strong>. Utiliza los reportes de tu área, identifica cuellos de botella y automatiza tus procesos del día a día.
                </p>
                <div className="inline-flex items-center px-8 py-4 bg-white/10 rounded-2xl text-sm font-bold border border-white/20">
                  Práctica Interna • Datos Corporativos
                </div>
              </div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
        )}

        {activeTab === 'glosario' && (
          <div className="py-20 animate-in fade-in duration-500 max-w-4xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-5xl font-black text-blue-950 mb-6">Glosario Técnico</h2>
                <p className="text-slate-600 text-lg">Hablar el lenguaje de los datos es vital para la comunicación en Biosteel.</p>
             </div>
             <div className="relative mb-12">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                <input 
                  type="text" 
                  placeholder="Buscar término (ej: DAX, ETL, YoY, RLS)..."
                  className="w-full pl-16 pr-8 py-6 rounded-3xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none transition-all shadow-xl bg-white text-lg font-medium"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <div className="grid md:grid-cols-2 gap-4">
                {filteredGlossary.map((item, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:border-blue-200 transition-all group">
                     <h4 className="font-black text-blue-900 mb-2 group-hover:text-blue-600 text-lg uppercase tracking-tighter">{item.term}</h4>
                     <p className="text-slate-500 leading-relaxed text-sm">{item.definition}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'contacto' && (
           <div className="py-20 animate-in zoom-in duration-500 max-w-4xl mx-auto">
              <div className="bg-blue-950 rounded-[64px] p-12 md:p-24 text-white shadow-2xl relative overflow-hidden">
                 <div className="relative z-10 text-center">
                    <h2 className="text-6xl font-black mb-10 leading-tight">¿Dudas Técnicas?</h2>
                    <p className="text-blue-200 text-xl mb-16 leading-relaxed max-w-2xl mx-auto">
                       Si encuentras un bloqueo con tu modelo de datos o una fórmula DAX que no cuadra, estoy aquí para apoyarte.
                    </p>
                    
                    <a 
                      href="mailto:vflorez.contacto@gmail.com"
                      className="inline-flex items-center space-x-6 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] hover:bg-white/20 transition-all group"
                    >
                       <div className="bg-blue-600 p-5 rounded-3xl group-hover:scale-110 transition-transform">
                          <Mail className="text-white" size={32} />
                       </div>
                       <div className="text-left">
                          <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-400 mb-1">Mentoría Personalizada</p>
                          <p className="text-2xl font-mono font-bold">vflorez.contacto@gmail.com</p>
                       </div>
                    </a>

                    <div className="mt-20 pt-10 border-t border-white/10 flex flex-col items-center">
                       <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.5em] mb-4">
                          Biosteel de Colombia SA &bull; IT BI Division
                       </p>
                       <div className="flex space-x-4 opacity-50">
                          <Globe size={16} />
                          <ShieldCheck size={16} />
                          <Terminal size={16} />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-100 py-16 mt-20">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-4">
               <div className="bg-blue-900 p-2 rounded-xl"><BarChart3 className="text-white" size={24} /></div>
               <div className="leading-none">
                  <h4 className="text-lg font-black text-blue-950">BIOSTEEL</h4>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Colombia SA &bull; 2025</p>
               </div>
            </div>
            <p className="text-slate-400 text-sm italic text-center md:text-right max-w-xs">
               "Juntos elevaremos el nivel analítico de Biosteel de Colombia SA."
            </p>
         </div>
      </footer>
    </div>
  );
};

export default App;