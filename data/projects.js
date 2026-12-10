/*
 * data/projects.js — Proyectos.
 * Un proyecto nuevo = un bloque nuevo en esta lista. No hay que tocar ninguna página.
 * Regla: todo proyecto nuevo se crea con visible:false hasta que se apruebe.
 *
 * Campos básicos: id (único, kebab-case), title, category, summary, tools[], visible, featured, order
 * Contenido de la página de detalle (todos opcionales, cada sección aparece solo si tiene datos):
 *   problem[]      Párrafos de "El problema"
 *   context[]      Párrafos de "Dónde lo usé" (sin datos que identifiquen a participantes)
 *   features[]     Lista de "Qué hace"
 *   structure      { intro, tree }  Cómo está organizado (tree = texto preformateado)
 *   decisions[]    Lista de "Decisiones técnicas"
 *   run            { intro, commands[] }  Cómo ejecutarlo
 *   description[]  Párrafos sueltos (para proyectos simples, sin las secciones de arriba)
 * Datos de la ficha y del panel lateral:
 *   version, platform, license, usage (texto corto de "Uso real")
 *   downloads [{ label, url, platform, version, size, sha256, note }]
 *   links { repo, demo, notebook }     (el README se enlaza solo, desde "repo")
 * Medios:
 *   thumbnail { src, alt }             Miniatura 16:9 de la tarjeta
 *   media [{ src, alt, caption }]      Capturas del detalle
 *   video { youtubeId, poster }        Video (YouTube, sin cookies). poster {src, alt} = portada local opcional
 * Proyectos de análisis (cualquier proyecto):
 *   badge          Etiqueta junto al resumen (ej. "Datos 100 % sintéticos")
 *   cardMeta       Texto de la tarjeta en lugar de "v1.0.0 · Windows"
 *   tabs[]         Si existe, la página de detalle se muestra con pestañas { id, label, blocks[] }.
 *                  Tipos de bloque: paragraphs, list, table, facts, stats, image, gallery, annotated, code, video, callout
 *                  paragraphs puede incluir link { label, url } para mostrar un botón de acción.
 *                  (campos de cada tipo en AGENTS.md, sección 4)
 */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  {
    id: 'vacation-liability-dashboard',
    title: 'Seguimiento de pasivo vacacional',
    category: 'data-analysis',
    summary: 'Dashboard ejecutivo para controlar el pasivo vacacional de una empresa: cuántos días de vacaciones acumulan los colaboradores, cuánto cuesta ese pasivo, qué parte está vencida y quiénes están en riesgo.',
    tools: ['Power BI', 'DAX', 'Power Query (M)', 'Excel'],
    badge: 'Datos 100 % sintéticos',
    cardMeta: 'Dashboard · Datos sintéticos',
    showcase: { heroOnly: true },
    license: 'MIT',
    links: { repo: 'https://github.com/begsbenny/pasivo-vacacional-bi', demo: '', notebook: '' },
    headerDownload: {
      label: 'Descargar .pbix (Power BI)',
      url: 'https://github.com/begsbenny/pasivo-vacacional-bi/releases/latest'
    },
    thumbnail: {
      src: 'assets/img/projects/pasivo-vacacional-thumb.webp',
      alt: 'Vista general del dashboard de pasivo vacacional en Power BI'
    },
    video: {
      youtubeId: 'oUNy_kq1-_s',
      poster: { src: 'assets/img/projects/pasivo-vacacional-poster.webp', alt: '' }
    },
    tabs: [
      {
        id: 'summary',
        label: 'Resumen',
        blocks: [
          {
            type: 'callout',
            text: 'Proyecto personal con datos 100 % sintéticos. Ninguna persona, DNI, correo, cliente ni empresa es real.'
          },
          {
            type: 'image',
            title: 'Dashboard ejecutivo',
            src: 'assets/img/projects/pasivo-vacacional-dashboard.webp',
            alt: 'Dashboard ejecutivo de seguimiento de pasivo vacacional, con filtros arriba, cinco tarjetas, evolución mensual, antigüedad del pasivo, pasivo por área y personas por nivel de riesgo',
            caption: 'Vista ejecutiva con corte a agosto de 2026.'
          },
          {
            type: 'stats',
            items: [
              { value: '236', label: 'colaboradores sintéticos' },
              { value: '70', label: 'columnas en la base' },
              { value: '9', label: 'indicadores en el dashboard' },
              { value: '22', label: 'elementos en el reporte' }
            ]
          },
          {
            type: 'paragraphs',
            title: 'El problema',
            items: [
              'Las vacaciones no gozadas son una obligación que la empresa acumula mes a mes y que se paga al salir el colaborador. Controlarlas permite:'
            ]
          },
          {
            type: 'list',
            items: [
              'Ver a tiempo qué áreas y personas concentran más días pendientes.',
              'Programar vacaciones y coordinar reemplazos antes de que el saldo se vuelva un problema.',
              'Anticipar el costo de liquidación por cesados y evitar pérdidas por saldos acumulados.'
            ]
          },
          {
            type: 'paragraphs',
            title: '¿Por qué este proyecto?',
            items: [
              'Empezó como un libro de Excel con cálculos y vistas propias. Lo llevé a Power BI porque es una herramienta mucho más adecuada para presentaciones ejecutivas y para explorar los datos con filtros.'
            ]
          },
          {
            type: 'list',
            title: 'Reglas de negocio',
            items: [
              'Cada mes un colaborador acumula 2.5 días (30 al año), prorrateados en el mes de ingreso y de salida.',
              'Pendiente del mes = pendiente anterior + días ganados − días usados.',
              'Nivel de riesgo según los días pendientes: Bajo hasta 30, Medio hasta 54, Alto hasta 59 y Muy alto desde 60. Los umbrales se leen de una tabla de parámetros, no están escritos en las fórmulas.',
              'Un saldo es vencido cuando corresponde a un año anterior al año de trabajo.'
            ]
          },
          {
            type: 'facts',
            title: 'Ficha del proyecto',
            items: [
              {
                label: 'Herramientas',
                value: 'Power BI Desktop (proyecto PBIP), DAX, Power Query (M) y Excel'
              },
              { label: 'Datos', value: '236 colaboradores sintéticos y 70 columnas' },
              { label: 'Reporte', value: '1 página a 1920 × 1080, con 22 elementos' },
              { label: 'Licencia', value: 'MIT' }
            ]
          },
          {
            type: 'paragraphs',
            title: 'Próximos pasos',
            items: [
              'Agregar un segundo panel de detalle por colaborador y de cesados.'
            ]
          },
          {
            type: 'paragraphs',
            title: 'Notas',
            items: [
              'Se usó Gemini como herramienta de consulta puntual, no como agente.',
              'Los datos son sintéticos. Cualquier parecido con personas o empresas reales es casual.'
            ]
          }
        ]
      },
      {
        id: 'dashboard',
        label: 'Dashboard',
        blocks: [
          {
            type: 'annotated',
            title: 'Cómo leer el dashboard',
            src: 'assets/img/projects/pasivo-vacacional-dashboard.webp',
            alt: 'Dashboard ejecutivo de seguimiento de pasivo vacacional, con filtros arriba, cinco tarjetas, evolución mensual, antigüedad del pasivo, pasivo por área y personas por nivel de riesgo',
            caption: 'Vista ejecutiva con corte a agosto de 2026.',
            markers: [
              {
                x: 37.6,
                y: 12.5,
                label: 'Filtros',
                text: 'Segmentador de mes y filtros cruzados por área, cliente, líder, estado y riesgo. Todo el reporte se recalcula con lo que elijas.'
              },
              {
                x: 3.2,
                y: 13.3,
                label: 'Tarjetas',
                text: 'Pasivo vacacional, costo provisionado, riesgo alto y muy alto, días vencidos y cesados del mes.'
              },
              { x: 3.2, y: 32, label: 'Evolución mensual', text: 'Tendencia del pasivo durante el año.' },
              {
                x: 60.3,
                y: 32,
                label: 'Antigüedad del pasivo',
                text: 'Días pendientes por año de generación (vigente frente a vencido).'
              },
              {
                x: 3.2,
                y: 64.2,
                label: 'Pasivo por área',
                text: 'Dónde se concentra el pasivo; la barra mayor se resalta automáticamente.'
              },
              { x: 41.2, y: 64.2, label: 'Personas por nivel de riesgo', text: 'Distribución en Bajo, Medio, Alto y Muy alto.' }
            ]
          },
          {
            type: 'table',
            title: 'Qué responde el dashboard',
            columns: ['Indicador', 'Qué muestra'],
            rows: [
              [
                'Pasivo vacacional',
                'Días pendientes del mes y su variación contra el mes anterior'
              ],
              [
                'Costo provisionado',
                'Valor monetario del pasivo (días pendientes × sueldo diario)'
              ],
              ['Riesgo alto y muy alto', '% de personas activas con un saldo elevado'],
              [
                'Días vencidos',
                'Días de años anteriores que no se gozaron, y su peso en el pasivo'
              ],
              ['Cesados del mes', 'Personas que salieron en el mes y costo por liquidar'],
              ['Evolución mensual', 'Tendencia del pasivo durante el año'],
              [
                'Antigüedad del pasivo',
                'Días pendientes por año de generación (vigente frente a vencido)'
              ],
              [
                'Pasivo por área',
                'Dónde se concentra el pasivo; la barra mayor se resalta automáticamente'
              ],
              ['Personas por nivel de riesgo', 'Distribución en Bajo, Medio, Alto y Muy alto']
            ]
          }
        ]
      },
      {
        id: 'model',
        label: 'Modelo de datos',
        blocks: [
          {
            type: 'image',
            title: 'Modelo de datos',
            src: 'assets/img/projects/pasivo-vacacional-modelo.webp',
            alt: 'Diagrama del modelo de datos: la tabla dim_Colaboradores se relaciona con fact_Mensual y con fact_Antiguedad por el ID del colaborador',
            caption: 'dim_Colaboradores se relaciona con fact_Mensual y con fact_Antiguedad por el ID del colaborador.'
          },
          {
            type: 'table',
            title: 'Tablas del modelo',
            columns: ['Tabla', 'Rol'],
            rows: [
              [
                'dim_Colaboradores',
                'Dimensión: datos del colaborador, estado (activo o cesado) y cliente'
              ],
              ['fact_Mensual', 'Hechos: pendiente y usados por persona y mes (tabla larga)'],
              ['fact_Antiguedad', 'Hechos: saldo pendiente por persona y año de generación'],
              [
                'tabla_parametros',
                'Tabla independiente (sin relaciones) que las medidas y columnas consultan con LOOKUPVALUE: año de trabajo, último mes cerrado, umbrales, días por año y meta mensual'
              ],
              ['_Medidas', 'Tabla que agrupa todas las medidas DAX']
            ]
          }
        ]
      },
      {
        id: 'code',
        label: 'Código DAX y M',
        blocks: [
          {
            type: 'list',
            title: 'Power Query (M)',
            items: [
              'Despivoteo (Table.UnpivotOtherColumns) de las columnas por mes (pendientes y usados) y de las columnas por año, para pasar de formato ancho a tablas largas.',
              'Combinación de consultas (Table.NestedJoin) por persona y mes para unir pendientes con usados.',
              'Tabla de apoyo en código (#table) para convertir el prefijo del mes en número y nombre.',
              'Consultas guiadas por parámetros: el año de trabajo y el mes de corte se leen de tabla_parametros para calcular los días ganados por año en fact_Antiguedad.',
              'Transformaciones de negocio: columna de estado (Activo o Cesado), reemplazo de clientes vacíos por Interno, agrupación de años en 2022 y antes, y clasificación Vigente o Vencido.',
              'Parámetro de ruta (RutaArchivo) para cambiar el origen de datos en un solo lugar.'
            ]
          },
          {
            type: 'paragraphs',
            title: 'DAX',
            items: [
              'Medidas de cálculo. Pasivo Vacacional, Costo Provisionado (con SUMX, RELATED y LOOKUPVALUE), Días Vencidos, % Días Vencidos, Personas Activas, Cesados del Mes, Costo Liquidación Cesados, % Cumplimiento Meta.'
            ]
          },
          {
            type: 'paragraphs',
            items: [
              'Comparación contra el mes anterior con control del contexto de filtro:'
            ]
          },
          {
            type: 'code',
            label: 'Pasivo Mes Anterior',
            text: 
              'Pasivo Mes Anterior =\n' +
              'VAR MesActual = MAX(fact_Mensual[Mes_Num])\n' +
              'RETURN\n' +
              'CALCULATE(\n' +
              '    [Pasivo Vacacional],\n' +
              '    REMOVEFILTERS(fact_Mensual[Mes_Nombre], fact_Mensual[Mes_Num]),\n' +
              '    fact_Mensual[Mes_Num] = MesActual - 1\n' +
              ')'
          },
          {
            type: 'paragraphs',
            items: [
              'Texto dinámico con FORMAT. Subtítulos y títulos de las tarjetas que cambian con el contexto, por ejemplo Subtítulo Riesgo, Subtítulo Vencidos, Costo Provisionado KPI (S/ 1.61 M), Título Riesgo y Subtítulo Corte.',
              'Color condicional. Medidas que devuelven códigos de color para el formato condicional:'
            ]
          },
          {
            type: 'code',
            label: 'Color Subtítulo Pasivo',
            text: 
              'Color Subtítulo Pasivo =\n' +
              'VAR MesActual = MAX(fact_Mensual[Mes_Num])\n' +
              'VAR PasivoAnt =\n' +
              '    CALCULATE(\n' +
              '        [Pasivo Vacacional],\n' +
              '        ALL(fact_Mensual[Mes_Nombre], fact_Mensual[Mes_Filtro], fact_Mensual[Mes_Num]),\n' +
              '        fact_Mensual[Mes_Num] = MesActual - 1\n' +
              '    )\n' +
              'VAR VarPasivo = [Pasivo Vacacional] - PasivoAnt\n' +
              'RETURN\n' +
              '    SWITCH(\n' +
              '        TRUE(),\n' +
              '        ISBLANK(PasivoAnt) || VarPasivo = 0, "#A1A1AA",\n' +
              '        VarPasivo > 0, "#F87171",\n' +
              '        "#D9F93B"\n' +
              '    )'
          },
          {
            type: 'paragraphs',
            items: [
              'Color Área Top resalta la barra del área con mayor pasivo usando ALLSELECTED y MAXX.',
              'Columnas calculadas. Nivel_Riesgo y Orden_Riesgo (con SWITCH(TRUE(), …) y umbrales desde parámetros, ordenadas con Ordenar por columna) y Mes_Filtro para el segmentador.',
              'Detalles de modelado. Medidas con + 0 para mostrar 0 en lugar de vacío, formatos numéricos personalizados y una tabla dedicada a las medidas.'
            ]
          }
        ]
      },
      {
        id: 'data',
        label: 'Datos y archivos',
        blocks: [
          {
            type: 'table',
            title: 'Base de datos',
            columns: ['Hoja', 'Contenido'],
            rows: [
              [
                'data (tabla tabla_vac)',
                '236 colaboradores sintéticos y 70 columnas: datos del colaborador, usados y pendientes por mes, gozados y devengados por año'
              ],
              [
                'parametros (tabla tabla_parametros)',
                'Año de trabajo, último mes cerrado, umbrales de riesgo, días por año y meta mensual'
              ]
            ],
            caption: 'Archivo: data/processed/base_pasivo_vacacional.xlsx'
          },
          {
            type: 'paragraphs',
            items: [
              'La base calcula los pendientes con fórmulas de Excel (incluido el prorrateo de ingreso y salida) y usa nombres definidos para leer los parámetros.'
            ]
          },
          {
            type: 'paragraphs',
            title: 'Opción rápida (recomendada)',
            items: [
              'Descarga el archivo .pbix listo para explorar directamente en Power BI Desktop, sin clonar el repositorio ni configurar rutas.'
            ],
            link: {
              label: 'Descargar .pbix (última versión)',
              url: 'https://github.com/begsbenny/pasivo-vacacional-bi/releases/latest'
            }
          },
          {
            type: 'list',
            title: 'Opción técnica (proyecto .pbip)',
            ordered: true,
            items: [
              'Instala Power BI Desktop (versión reciente). Si no puedes abrir el .pbip, activa la opción de proyectos de Power BI en Archivo > Opciones y configuración > Opciones > Características en versión preliminar.',
              'Clona el repositorio: git clone https://github.com/begsbenny/pasivo-vacacional-bi.git',
              'Abre PasivoVacacional.pbip con Power BI Desktop.',
              'En Transformar datos > Administrar parámetros, cambia RutaArchivo por la ruta completa de data/processed/base_pasivo_vacacional.xlsx en tu equipo.',
              'Pulsa Actualizar.'
            ]
          },
          {
            type: 'code',
            label: 'Estructura del repositorio',
            text: 
              'pasivo-vacacional-bi/\n' +
              '├── PasivoVacacional.pbip\n' +
              '├── PasivoVacacional.Report/          # reporte (formato PBIR)\n' +
              '├── PasivoVacacional.SemanticModel/   # modelo semántico (formato TMDL)\n' +
              '├── data/processed/\n' +
              '│   └── base_pasivo_vacacional.xlsx\n' +
              '├── assets/                           # capturas y GIF del README\n' +
              '├── LICENSE\n' +
              '└── README.md'
          }
        ]
      }
    ],
    visible: true,
    featured: true,
    order: 0
  },
  {
    id: 'operations-generator',
    title: 'Generador de operaciones',
    category: 'tools',
    summary: 'Aplicación de escritorio para generar sumas, restas, multiplicaciones y divisiones exactas en formato vertical, con dificultad ajustable y apoyo de facilitación.',
    tools: ['Python', 'CustomTkinter', 'PyInstaller', 'pytest'],
    badge: 'Aplicación local · sin conexión',
    cardMeta: 'Práctica de cálculo · Windows',
    showcase: {
      featureColumns: 3,
      solution: 'Una aplicación de escritorio en formato vertical familiar, con controles para definir cifras, operación y valor máximo. Las guías laterales y el código junto al botón ayudan a quien facilita a orientar sin resolver cada ejercicio sobre la marcha.',
      videoCaption: 'Demostración rápida del Generador de Operaciones en funcionamiento.',
      result: 'Versión 1.1.1 probada en Windows. Las divisiones son exactas, las restas no producen resultados negativos y cada ejercicio se muestra primero sin respuesta para revelarla al presionar Enter otra vez. Lo indicado sobre su uso responde a observaciones de práctica, no a resultados de un estudio.',
      proofs: [
        { title: 'Lógica separada y comprobable', text: 'La generación e interpretación de campos usa Python puro, sin dependencias visuales, y se prueba sin abrir ventanas.' },
        { title: 'Divisiones exactas por construcción', text: 'Construye cada división a partir del divisor y el cociente, sin probar dividendos al azar hasta encontrar uno divisible.' },
        { title: 'Código de apoyo para facilitar', text: 'Traduce el resultado a letras y muestra una cuadrícula de referencia para que quien facilita pueda orientar sin resolverlo mentalmente.' },
        { title: 'Presentación estable', text: 'Reserva espacio para el resultado más largo posible, evitando que la operación cambie de posición entre ejercicios.' }
      ]
    },
    version: '1.1.1',
    platform: 'Windows',
    license: 'MIT',
    problem: [
      'Plantear operaciones en la pizarra, esperar respuestas y verificar cálculos largos consumía tiempo de sesión; además, requería que el facilitador resolviera mentalmente cada ejercicio para guiar a los participantes.'
    ],
    features: [
      'Ajuste de dificultad: permite configurar el número de cifras (arriba y abajo) y el valor máximo para adaptar el nivel de cada ejercicio.',
      'Cuatro operaciones básicas: genera sumas, restas (sin resultados negativos), multiplicaciones y divisiones (siempre exactas sin residuo).',
      'Presentación en dos tiempos: primer Enter muestra la operación con resultado oculto; segundo Enter revela la respuesta.',
      'Colores por posición: resalta unidades (azul), decenas (rojo) y centenas (verde) en ciclo para facilitar el valor posicional.',
      'Código de apoyo al facilitador: muestra el resultado cifrado en letras (1=a..9=i, 0=?) y una cuadrícula de referencia rápida.',
      'Ajuste dinámico y zoom: reserva espacio de fila para evitar desplazamientos al generar nuevas operaciones y permite zoom con la rueda del ratón.'
    ],
    structure: {
      intro: 'La lógica de generación e interpretación de parámetros es Python puro (src/operaciones/logic.py) sin dependencias de GUI, cubierta por pruebas automáticas con pytest.',
      tree:
        'generador-operaciones/\n' +
        '├── src/operaciones/\n' +
        '│   ├── __init__.py   Versión, autor y fecha\n' +
        '│   ├── config.py     Constantes, colores, tema y valores por defecto\n' +
        '│   ├── logic.py      Generación e interpretación de campos (Python puro)\n' +
        '│   ├── gui.py        Interfaz en CustomTkinter\n' +
        '│   ├── recursos.py   Carga del icono\n' +
        '│   ├── __main__.py   Arranque del paquete\n' +
        '│   └── assets/       Icono\n' +
        '├── tests/            Pruebas automáticas\n' +
        '├── scripts/          build_exe.py\n' +
        '├── docs/             Capturas del proyecto\n' +
        '└── run.py            Lanzador'
    },
    decisions: [
        'Lógica matemática independiente de la interfaz gráfica para permitir pruebas unitarias con pytest.',
        'Generación de divisiones construidas mediante multiplicación directa (divisor × cociente) en lugar de bucles de búsqueda aleatoria para evitar bloqueos.',
        'Reserva de espacio dinámico según la longitud máxima esperada para evitar el parpadeo o desplazamiento de la pantalla al generar nuevos ejercicios.',
        'Fuente monoespaciada con resaltado de color por columna para distinguir unidades, decenas y centenas.'
    ],
    run: {
      intro: 'Requiere Python 3.10 o superior en Windows:',
      commands: [
        'git clone https://github.com/begsbenny/generador-operaciones.git',
        'cd generador-operaciones',
        'python -m venv .venv',
        '.venv\\Scripts\\activate',
        'pip install -e ".[dev]"',
        'python run.py',
        'pytest    # ejecuta las pruebas automáticas'
      ]
    },
    downloads: [
      {
        label: 'Descargar para Windows (v1.1.1)',
        url: 'https://github.com/begsbenny/generador-operaciones/releases/download/v1.1.1/GeneradorOperaciones-v1.1.1-windows.zip',
        platform: 'Windows',
        version: '1.1.1',
        size: '11,5 MB',
        sha256: '5219547be084f9e6a257d83cd605a58dabf1e1ab4210b4fda8f90adb91f07de8',
        note: 'Descomprime la carpeta y ejecuta GeneradorOperaciones.exe. Si Windows SmartScreen muestra un aviso de ejecutable no firmado, selecciona «Más información» y luego «Ejecutar de todas formas».'
      }
    ],
    links: { repo: 'https://github.com/begsbenny/generador-operaciones', demo: '', notebook: '' },
    thumbnail: { src: 'assets/img/projects/operations-thumb.webp', alt: 'Generador de operaciones mostrando la suma 28 más 97 igual a 125 con colores por posición' },
    media: [
      { src: 'assets/img/projects/operations-1.webp', alt: 'Generador de operaciones mostrando la suma 28 más 97 con el resultado oculto', caption: 'Suma antes de revelar la respuesta: el código «abe» permite consultar 125 sin interrumpir el ejercicio.' },
      { src: 'assets/img/projects/operations-3.webp', alt: 'Generador de operaciones mostrando 15763 menos 735 igual a 15028', caption: 'Resta con números grandes y colores por valor posicional.' },
      { src: 'assets/img/projects/operations-4.webp', alt: 'Generador de operaciones mostrando 63 por 3 igual a 189', caption: 'Multiplicación con alineación a la derecha para mantener las unidades en la misma columna.' },
      { src: 'assets/img/projects/operations-5.webp', alt: 'Generador de operaciones mostrando la división 128 entre 64 igual a 2', caption: 'División exacta: siempre genera resultados enteros sin residuo.' }
    ],
    video: { youtubeId: '2_NqR8FgZXU' },
    visible: true,
    featured: true,
    order: 2
  },
  {
    id: 'syllable-generator',
    title: 'Generador de sílabas',
    category: 'tools',
    summary: 'Aplicación de escritorio que genera al instante secuencias de sílabas adaptadas para practicar lectura; texto grande, colores por vocal y sin conexión.',
    tools: ['Python', 'CustomTkinter', 'PyInstaller', 'pytest'],
    badge: 'Aplicación local · sin conexión',
    cardMeta: 'Apoyo a la lectura · Windows',
    showcase: {
      featureColumns: 3,
      solution: 'Una aplicación de escritorio limpia con la palabra centrada y controles sencillos para variar la cantidad de sílabas y las consonantes al instante, facilitando la práctica individual o proyectada sin borrar ni reescribir en la pizarra.',
      videoCaption: 'Demostración rápida del Generador de Sílabas en funcionamiento.',
      result: 'Versión v1.2.1 probada en contexto real de taller. Permite graduar el nivel desde 2 sílabas simples hasta grupos complejos (ch, ll, cr, tr), con diferenciación visual por colores y respuesta inmediata con una sola tecla. Lo indicado sobre su uso responde a observaciones de práctica, no a resultados de un estudio.',
      proofs: [
        { title: 'Legibilidad ajustable', text: 'La palabra permanece centrada al cambiar el tamaño del texto con la rueda del ratón, lo que permite ajustarla a una pantalla o proyección.' },
        { title: 'Arquitectura desacoplada', text: 'La generación y segmentación silábica (logic.py) son Python puro, totalmente independientes de la interfaz gráfica.' },
        { title: 'Tipografía pedagógica integrada', text: 'La fuente Andika se incluye en el paquete para no depender de una instalación externa; si no se puede cargar, la aplicación recurre a Verdana.' },
        { title: 'Reglas ortográficas del español', text: '«Qu» y «gu» se combinan solo con «e» o «i»; los dígrafos y grupos consonánticos se colorean junto con su vocal.' }
      ]
    },
    version: '1.2.1',
    platform: 'Windows',
    license: 'MIT (fuente Andika bajo SIL OFL 1.1)',
    problem: [
      'Escribir ejemplos en la pizarra, borrar y adaptar el ejercicio al ritmo de cada participante consumía tiempo valioso de sesión, dificultando mantener una dinámica fluida cuando existían niveles de lectura heterogéneos.'
    ],
    features: [
      'Cantidad de sílabas: configura la longitud de la palabra (desde 1 hasta 5 o más sílabas) para graduar la dificultad del ejercicio.',
      'Selección de consonantes: permite elegir entre 35 opciones, desde consonantes simples hasta dígrafos (ch, ll, qu, gu) y grupos consonánticos (cr, fr, tr).',
      'Modo coloreado: asigna un color distintivo a cada vocal (a azul, e rojo, i naranja, o verde, u morado) para facilitar la asociación visual.',
      'Modo balanceado: distribuye las vocales evitando repetirlas dentro de una misma palabra mientras sea posible.',
      'Inclusión de vocal sola: opción para incluir vocales independientes al inicio o dentro de las combinaciones silábicas.',
      'Generación instantánea: genera combinaciones sin repetir la palabra anterior mediante el botón o la tecla Enter, con zoom mediante rueda del ratón.'
    ],
    structure: {
      intro: 'La lógica de generación silábica es Python puro (src/silabas/logic.py) desacoplada de la interfaz gráfica (gui.py), lo que permite ejecutar pruebas unitarias automáticas sin abrir ventanas.',
      tree:
        'src/silabas/\n' +
        '├── __init__.py   Metadatos, versión y autor\n' +
        '├── config.py     Constantes, paleta de colores y ajustes\n' +
        '├── logic.py      Generación de palabras y segmentación (Python puro)\n' +
        '├── gui.py        Interfaz de usuario en CustomTkinter\n' +
        '├── recursos.py   Carga de fuente Andika e icono empaquetado\n' +
        '├── __main__.py   Punto de entrada del paquete\n' +
        '└── assets/       Icono y tipografía Andika (SIL OFL 1.1)\n' +
        'tests/            Pruebas unitarias automáticas con pytest\n' +
        'scripts/          build_exe.py (empaquetado independiente con PyInstaller)'
    },
    decisions: [
      'Lógica de generación y segmentación separada de la interfaz gráfica para probarla con pytest sin abrir ventanas.',
      'Inclusión de la tipografía libre Andika dentro del empaquetado para asegurar legibilidad pedagógica sin requerir instalación en el sistema.',
      'Centrado exacto en pantalla mediante cálculo dinámico de caja delimitadora (bbox) para mantener la palabra centrada incluso al aplicar zoom.',
      'Aplicación de reglas de combinación y coloreado: qu y gu solo se combinan con e o i; los dígrafos y grupos consonánticos se colorean junto con su vocal.'
    ],
    run: {
      intro: 'Requiere Python 3.10 o superior en Windows:',
      commands: [
        'git clone https://github.com/begsbenny/generador-silabas.git',
        'cd generador-silabas',
        'python -m venv .venv',
        '.venv\\Scripts\\activate',
        'pip install -e ".[dev]"',
        'python run.py',
        'pytest    # ejecuta las pruebas automáticas'
      ]
    },
    downloads: [
      {
        label: 'Descargar para Windows (v1.2.1)',
        url: 'https://github.com/begsbenny/generador-silabas/releases/download/v1.2.1/GeneradorSilabas-v1.2.1-windows.zip',
        platform: 'Windows',
        version: '1.2.1',
        size: '11,6 MB',
        sha256: '46c9d58f577cd31cf1bbfb28696d35d7d26f25c9541ede5d957b0da70dfe7388',
        note: 'Descomprime la carpeta y ejecuta GeneradorSilabas.exe. Si Windows SmartScreen muestra un aviso de ejecutable no firmado, selecciona «Más información» y luego «Ejecutar de todas formas».'
      }
    ],
    links: { repo: 'https://github.com/begsbenny/generador-silabas', demo: '', notebook: '' },
    thumbnail: { src: 'assets/img/projects/syllables-thumb.webp', alt: 'Generador de sílabas mostrando la palabra titutatote de cinco sílabas con colores por vocal' },
    media: [
      { src: 'assets/img/projects/syllables-1.webp', alt: 'Generador de sílabas en modo coloreado mostrando la palabra mamemi', caption: 'Modo coloreado: asigna un color único a cada vocal para apoyar la discriminación visual.' },
      { src: 'assets/img/projects/syllables-2.webp', alt: 'Generador de sílabas en nivel inicial mostrando la palabra mase de dos sílabas', caption: 'Nivel inicial: palabras de dos sílabas simples para comenzar la práctica.' },
      { src: 'assets/img/projects/syllables-3.webp', alt: 'Generador de sílabas mostrando la palabra titutatote de cinco sílabas en modo balanceado', caption: 'Modo balanceado: 5 sílabas combinando las cinco vocales sin repetir.' },
      { src: 'assets/img/projects/syllables-4.webp', alt: 'Generador de sílabas mostrando la palabra guichagueko con consonantes compuestas', caption: 'Consonantes compuestas: manejo de grupos como ch, gu y k con coloreado conjunto.' }
    ],
    video: { youtubeId: 'bOfTW9_3SR4' },
    visible: true,
    featured: false,
    order: 3
  },

  /* ---------- OCULTOS: se mostrarán cuando estén listos ---------- */
  {
    id: 'local-pdf-tool',
    title: 'Herramienta local de PDF',
    category: 'tools',
    summary: 'Aplicación para unir, dividir y ordenar PDF con miniaturas de las páginas.',
    description: [
      'Aplicación local, parecida a iLovePDF, que funciona en tu computadora sin subir archivos a ningún sitio.',
      'Permite unir y dividir documentos, y ordenar las páginas arrastrando sus miniaturas. Usa la librería pypdf.'
    ],
    tools: ['Python', 'pypdf'],
    visible: false,
    featured: false,
    order: 3,
    links: { repo: '', demo: '', notebook: '' }
  },
  {
    id: 'titanic-classification',
    title: 'Clasificación Titanic',
    category: 'machine-learning',
    summary: 'Proyecto completo de clasificación en un notebook de Google Colab.',
    description: ['Notebook de Google Colab separado del proyecto original Core_Learning_Algorithms, como proyecto completo e independiente.'],
    tools: ['Python', 'Google Colab'],
    visible: false,
    featured: false,
    order: 4,
    links: { repo: '', demo: '', notebook: '' }
  },
  {
    id: 'iris-classification',
    title: 'Iris: clasificación',
    category: 'machine-learning',
    summary: 'Clasificación del conjunto de datos Iris en un notebook de Google Colab.',
    description: ['Notebook de Google Colab separado del proyecto original Core_Learning_Algorithms, como proyecto completo e independiente.'],
    tools: ['Python', 'Google Colab'],
    visible: false,
    featured: false,
    order: 5,
    links: { repo: '', demo: '', notebook: '' }
  },
  {
    id: 'iris-clustering',
    title: 'Iris: clustering',
    category: 'machine-learning',
    summary: 'Agrupamiento del conjunto de datos Iris en un notebook de Google Colab.',
    description: ['Notebook de Google Colab separado del proyecto original Core_Learning_Algorithms, como proyecto completo e independiente.'],
    tools: ['Python', 'Google Colab'],
    visible: false,
    featured: false,
    order: 6,
    links: { repo: '', demo: '', notebook: '' }
  },

  /* ---------- PROYECTOS PUBLICADOS ---------- */
  {
    id: 'documorph',
    title: 'DOCUmorph',
    category: 'tools',
    summary: 'Aplicación de escritorio para trabajar con PDF e imágenes; los archivos se procesan en tu equipo, sin conexión ni cuentas.',
    tools: ['Python', 'PySide6', 'PyMuPDF', 'pypdf', 'cryptography', 'QtAwesome'],
    badge: 'Aplicación local · sin conexión',
    cardMeta: 'Aplicación de escritorio · Windows',
    showcase: {
      metrics: [
        { value: '8', label: 'herramientas' },
        { value: '100 %', label: 'local' },
        { value: 'AES-256', label: 'cifrado' },
        { value: 'v0.1.0', label: 'versión' }
      ],
      solution: 'Una aplicación de escritorio moderna, con tema claro y oscuro, que reúne las utilidades esenciales para PDFs de forma 100 % local y sin conexión. Está diseñada con arquitectura modular («una herramienta = un archivo») para crecer de manera limpia y aislada, sin cuentas ni servidores.',
      videoCaption: 'Demostración rápida de DOCUmorph en funcionamiento.',
      result: 'Versión v0.1.0 (alfa) funcional y probada en Windows con 8 herramientas listas para usar, incluido cifrado AES-256, comparación visual y textual, y guardado seguro mediante archivos temporales. Viene empaquetada en un ejecutable independiente y preparada para seguir ampliándose.',
      proofs: [
        { title: 'Privacidad desde el diseño', text: 'Los PDF se procesan en el equipo, sin cuentas ni servidores.' },
        { title: 'Arquitectura modular', text: 'Cada herramienta tiene un archivo independiente dentro de tools/ y la aplicación lo descubre al iniciar.' },
        { title: 'Interfaz coherente', text: 'Las pantallas comparten componentes y permiten cambiar entre tema claro y oscuro.' },
        { title: 'Guardado seguro', text: 'Los archivos se preparan en un temporal y se renombran al completar el guardado.' }
      ]
    },
    version: '0.1.0',
    platform: 'Windows',
    license: 'GNU AGPL-3.0',
    problem: [
      'Tareas cotidianas con PDFs, como unir contratos, dividir documentos personales o proteger archivos, suelen resolverse subiendo información confidencial a servicios web de terceros. Al hacerlo, el archivo sale de tu equipo y su privacidad queda en manos de plataformas externas.'
    ],
    features: [
      'Unir PDF: combina archivos, permite reordenar sus tarjetas y ajustar su tamaño con Ctrl + rueda.',
      'Dividir PDF: crea documentos desde rangos de páginas configurables, incluso solapados, con miniaturas de sus límites.',
      'Comparar PDF: muestra diferencias de texto y permite revisar páginas renderizadas lado a lado.',
      'Ordenar páginas: reordena, gira, duplica o elimina páginas antes de guardar una copia.',
      'Rotar PDF: gira todas las páginas o solo las elegidas, con vista previa.',
      'Imágenes a PDF: combina imágenes en el orden elegido y permite configurar tamaño y orientación.',
      'PDF a JPG: exporta cada página como imagen o extrae las imágenes incrustadas.',
      'Proteger PDF: cifra documentos con contraseña usando AES-256.'
    ],
    structure: {
      intro: 'Cada herramienta tiene un módulo independiente (un archivo por herramienta) dentro de tools/; la aplicación los descubre al iniciar y pueden reutilizar componentes compartidos.',
      tree:
        'documorph/\n' +
        '├── app_info.py          Identidad y metadatos de la aplicación\n' +
        '├── main.py              Punto de entrada\n' +
        '├── requirements.txt\n' +
        '├── build_exe.ps1        Genera el ejecutable de Windows\n' +
        '├── LICENSE              GNU AGPL-3.0\n' +
        '├── THIRD_PARTY_NOTICES.md\n' +
        '├── assets/               Iconos de la aplicación\n' +
        '├── docs/                 Logo, banner y capturas\n' +
        '├── tests/                Pruebas automáticas\n' +
        '├── ui/                   Ventana, tema, widgets y componentes\n' +
        '└── tools/                Herramientas, descubiertas al iniciar'
    },
    decisions: [
      'La lógica de procesamiento no depende de Qt, por lo que puede reutilizarse desde otros scripts.',
      'Las miniaturas y operaciones largas corren en hilos aparte; las miniaturas usan caché y se cancelan solicitudes obsoletas.',
      'Los colores se definen en ui/theme.py y el tema claro u oscuro se puede cambiar sin reiniciar.',
      'Los PDF se guardan primero en un archivo temporal y se renombran al terminar para evitar resultados incompletos.'
    ],
    run: {
      intro: 'Requiere Python 3.10 o superior. En Windows:',
      commands: [
        'git clone https://github.com/begsbenny/documorph.git',
        'cd documorph',
        'python -m venv .venv',
        '.\\.venv\\Scripts\\Activate.ps1',
        'python -m pip install -r requirements.txt',
        'python main.py'
      ]
    },
    downloads: [
      {
        label: 'Descargar para Windows',
        url: 'https://github.com/begsbenny/documorph/releases/download/v0.1.0/DOCUmorph-v0.1.0-windows.zip',
        platform: 'Windows',
        version: '0.1.0',
        size: '150,6 MB',
        sha256: '5641de6719bf2bc3fd390232ea969a27bce215dbb84a386866bc101371b24973',
        note: 'Descomprime el ZIP completo y abre DOCUmorph.exe. Windows SmartScreen puede mostrar «Windows protegió tu PC» porque el ejecutable no tiene firma digital; selecciona «Más información» y luego «Ejecutar de todos modos».'
      }
    ],
    links: { repo: 'https://github.com/begsbenny/documorph', demo: '', notebook: '' },
    thumbnail: {
      src: 'assets/img/projects/documorph-2.webp',
      alt: 'Herramienta Unir PDF de DOCUmorph con tarjetas de documentos y controles para reordenar archivos'
    },
    media: [
      {
        src: 'assets/img/projects/documorph-1.webp',
        alt: 'Pantalla de inicio de DOCUmorph con la barra lateral de herramientas, el acceso al cambio de tema y una vista general de la aplicación',
        caption: 'Pantalla de inicio con las ocho herramientas disponibles en la barra lateral.'
      },
      {
        src: 'assets/img/projects/documorph-2.webp',
        alt: 'Herramienta Unir PDF con tarjetas de documentos, miniaturas de páginas y controles para reordenar archivos',
        caption: 'Las tarjetas muestran las primeras páginas y se pueden reordenar arrastrándolas.'
      },
      {
        src: 'assets/img/projects/documorph-4.webp',
        alt: 'Herramienta Dividir PDF con varios cortes y controles para elegir las páginas inicial y final',
        caption: 'Define varios cortes con sus páginas de inicio y fin.'
      },
      {
        src: 'assets/img/projects/documorph-3.webp',
        alt: 'Herramienta Comparar PDF con diferencias de texto resaltadas en rojo y verde',
        caption: 'La comparación de texto resalta las líneas eliminadas y añadidas.'
      }
    ],
    video: {
      youtubeId: 'OL2zduVz34k',
      poster: { src: 'assets/img/projects/documorph-1.webp', alt: 'Vista previa de la demostración de DOCUmorph' }
    },
    visible: true,
    featured: true,
    order: 1
  }
];
