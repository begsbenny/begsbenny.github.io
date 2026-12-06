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
    cardMeta: 'Power BI · Datos sintéticos',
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
            type: 'video',
            title: 'Demostración',
            video: {
              youtubeId: 'oUNy_kq1-_s',
              poster: { src: 'assets/img/projects/pasivo-vacacional-poster.webp', alt: '' }
            }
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
    summary: 'Genera sumas, restas, multiplicaciones y divisiones exactas en formato vertical, con la dificultad ajustable por cifras y valor máximo.',
    tools: ['Python', 'CustomTkinter', 'PyInstaller', 'pytest'],
    badge: 'App de escritorio',
    version: '1.1.1',
    platform: 'Windows',
    license: 'MIT',
    usage: 'Taller de lectoescritura y cálculo, durante mis prácticas de Psicología',
    problem: [
      'Había que ofrecer ejercicios nuevos al instante, para que varias personas participaran sin depender de que yo escribiera cada ejemplo en la pizarra.'
    ],
    context: [
      'Lo desarrollé durante mis prácticas de Psicología en un centro de salud mental comunitario, para el taller de lectoescritura y cálculo, del que yo era responsable. El taller tenía dos sesiones de una hora con los mismos participantes, y esta aplicación se usaba en la parte de práctica, dentro de un proceso con más actividades.',
      'Tener los ejercicios listos al instante buscaba agilizar la participación de todos y, al ser una actividad en computadora, invitar a participar a más personas. A veces yo dirigía la actividad; otras, cuando había otros internos, daba las indicaciones y me sentaba a apoyar de forma individual a algunos participantes mientras otra persona dirigía esta parte.',
      'Lo usé en un taller de cálculo, proyectado con laptop y proyector, para practicar con ejercicios nuevos al instante.'
    ],
    features: [
      'Cifras de arriba y de abajo, y valor máximo ajustables, para cambiar la dificultad.',
      'Suma, resta, multiplicación y división. La resta nunca da negativo y la división siempre es exacta.',
      'Primer Enter: la operación con el resultado oculto. Segundo Enter: el resultado.',
      'Colores por posición: unidades azul, decenas rojo y centenas verde; el ciclo se repite.',
      'Ayuda para quien dirige la actividad: el resultado en letras (1 = a … 9 = i; el 0 se marca con ?) y una cuadrícula de 3×3, para conocerlo de antemano y orientar al participante.',
      'Zoom con la rueda del ratón. Funciona sin conexión y no guarda ni envía datos de quienes participan.'
    ],
    structure: {
      intro: 'La lógica es Python puro y está separada de la interfaz, con pruebas automáticas en pytest.',
      tree:
        'src/operaciones/\n' +
        '├── __init__.py   Versión, autor y fecha\n' +
        '├── config.py     Constantes, colores, tema y valores por defecto\n' +
        '├── logic.py      Generación de operaciones e interpretación de los campos (Python puro)\n' +
        '├── gui.py        Clase OperacionesApp (CustomTkinter)\n' +
        '├── recursos.py   Carga del icono\n' +
        '├── __main__.py   Arranque\n' +
        '└── assets/       Icono\n' +
        'tests/            Pruebas\n' +
        'scripts/          build_exe.py (genera el ejecutable)'
    },
    decisions: [
      'La generación de operaciones no depende de la interfaz, así se puede probar sin abrir la ventana.',
      'Código organizado como paquete (src/operaciones) y sin variables globales.',
      'Las divisiones tienen un tope de intentos: si los parámetros no permiten una división exacta, el programa falla con un error en lugar de bloquearse.',
      'Privacidad desde el diseño: funciona sin conexión y no guarda ni envía datos de quienes participan.'
    ],
    run: {
      intro: 'Requiere Python 3.10 o superior. En Windows:',
      commands: [
        'git clone https://github.com/begsbenny/generador-operaciones.git',
        'cd generador-operaciones',
        'python -m venv .venv',
        '.venv\\Scripts\\activate',
        'pip install -e ".[dev]"',
        'python run.py',
        'pytest    # pruebas'
      ]
    },
    downloads: [
      {
        label: 'Descargar para Windows',
        url: 'https://github.com/begsbenny/generador-operaciones/releases/download/v1.1.1/GeneradorOperaciones-v1.1.1-windows.zip',
        platform: 'Windows',
        version: '1.1.1',
        size: '10,9 MB',
        sha256: '5219547be084f9e6a257d83cd605a58dabf1e1ab4210b4fda8f90adb91f07de8',
        note: 'Descomprime la carpeta y abre GeneradorOperaciones.exe, con todos los archivos juntos. Windows SmartScreen puede mostrar un aviso porque el programa no tiene firma digital: pulsa «Más información» y luego «Ejecutar de todas formas».'
      }
    ],
    links: { repo: 'https://github.com/begsbenny/generador-operaciones', demo: '', notebook: '' },
    thumbnail: { src: 'assets/img/projects/operations-thumb.webp', alt: 'Generador de operaciones mostrando la suma 28 más 97 igual a 125 con colores por posición' },
    media: [
      { src: 'assets/img/projects/operations-1.webp', alt: 'Operación 128 dividido entre 64 con el resultado oculto', caption: 'Primer Enter: la operación con el resultado oculto. Cada dígito toma un color según su posición.' },
      { src: 'assets/img/projects/operations-2.webp', alt: 'Operación 128 dividido entre 64 con el resultado 2', caption: 'Segundo Enter: se muestra el resultado.' },
      { src: 'assets/img/projects/operations-3.webp', alt: 'Resta de cinco cifras: 15763 menos 735 igual a 15028', caption: 'Con más cifras, los colores se repiten en ciclo.' }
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
    summary: 'Genera palabras con sílabas al azar (consonante + vocal), con las consonantes a practicar a elección y color por vocal.',
    tools: ['Python', 'CustomTkinter', 'PyInstaller', 'pytest'],
    badge: 'App de escritorio',
    version: '1.2.1',
    platform: 'Windows',
    license: 'MIT (la fuente Andika, SIL OFL 1.1)',
    usage: 'Taller de lectoescritura y cálculo, durante mis prácticas de Psicología',
    problem: [
      'Había que ofrecer ejercicios nuevos al instante, para que varias personas participaran sin depender de que yo escribiera cada ejemplo en la pizarra.'
    ],
    context: [
      'Lo desarrollé durante mis prácticas de Psicología en un centro de salud mental comunitario, para el taller de lectoescritura y cálculo, del que yo era responsable. El taller tenía dos sesiones de una hora con los mismos participantes, y esta aplicación se usaba en la parte de práctica de lectura, dentro de un proceso con más actividades.',
      'Tener las palabras listas al instante buscaba agilizar la participación de todos y, al ser una actividad en computadora, invitar a participar a más personas. A veces yo dirigía la actividad; otras, cuando había otros internos, daba las indicaciones y me sentaba a apoyar de forma individual a algunos participantes mientras otra persona dirigía esta parte.',
      'Lo usé en un taller de lectoescritura, proyectado con laptop y proyector, para practicar con ejercicios nuevos al instante.'
    ],
    features: [
      'Se elige cuántas sílabas tiene cada palabra.',
      '35 consonantes y grupos para practicar: simples, ch, ll, ñ, qu, gu y grupos como cr, fr o tr. Con pocas consonantes el ejercicio es más fácil.',
      'Vocal sola opcional, además de consonante más vocal.',
      'Modo coloreado: cada sílaba toma el color de su vocal (a azul, e rojo, i naranja, o verde, u morado).',
      'Modo balanceado: dentro de una palabra evita repetir vocales mientras sea posible.',
      'Generar con el botón o con Enter, sin repetir la palabra anterior. Zoom con la rueda del ratón.',
      'Funciona sin conexión y no guarda ni envía datos de quienes participan.'
    ],
    structure: {
      intro: 'La lógica es Python puro y está separada de la interfaz, con pruebas automáticas en pytest.',
      tree:
        'src/silabas/\n' +
        '├── __init__.py   Versión, autor y fecha\n' +
        '├── config.py     Constantes, colores, tema y valores por defecto\n' +
        '├── logic.py      Generación de palabras y segmentación (Python puro)\n' +
        '├── gui.py        Clase SilabasApp (CustomTkinter)\n' +
        '├── recursos.py   Carga de la fuente Andika y del icono\n' +
        '├── __main__.py   Arranque\n' +
        '└── assets/       Icono y fonts/ (Andika, con su licencia)\n' +
        'tests/            Pruebas\n' +
        'scripts/          build_exe.py (genera el ejecutable)'
    },
    decisions: [
      'La generación de palabras no depende de la interfaz, así se puede probar sin abrir la ventana.',
      'Código organizado como paquete (src/silabas) y sin variables globales.',
      'Los grupos qu y gu se dibujan junto a su vocal (e o i) con el color de esa vocal.',
      'La palabra se muestra con la fuente Andika, incluida en el programa, para no depender de fuentes instaladas. Se distribuye con su licencia (SIL OFL 1.1) y un archivo de avisos de terceros.',
      'Privacidad desde el diseño: funciona sin conexión y no guarda ni envía datos de quienes participan.'
    ],
    run: {
      intro: 'Requiere Python 3.10 o superior. En Windows:',
      commands: [
        'git clone https://github.com/begsbenny/generador-silabas.git',
        'cd generador-silabas',
        'python -m venv .venv',
        '.venv\\Scripts\\activate',
        'pip install -e ".[dev]"',
        'python run.py',
        'pytest    # pruebas'
      ]
    },
    downloads: [
      {
        label: 'Descargar para Windows',
        url: 'https://github.com/begsbenny/generador-silabas/releases/download/v1.2.1/GeneradorSilabas-v1.2.1-windows.zip',
        platform: 'Windows',
        version: '1.2.1',
        size: '11,6 MB',
        sha256: '46c9d58f577cd31cf1bbfb28696d35d7d26f25c9541ede5d957b0da70dfe7388',
        note: 'Descomprime la carpeta y abre GeneradorSilabas.exe, con todos los archivos juntos. Windows SmartScreen puede mostrar un aviso porque el programa no tiene firma digital: pulsa «Más información» y luego «Ejecutar de todas formas».'
      }
    ],
    links: { repo: 'https://github.com/begsbenny/generador-silabas', demo: '', notebook: '' },
    thumbnail: { src: 'assets/img/projects/syllables-thumb.webp', alt: 'Generador de sílabas mostrando la palabra titutatote con un color por vocal' },
    media: [
      { src: 'assets/img/projects/syllables-1.webp', alt: 'Palabra cuquijo en blanco, con las consonantes c, j y qu marcadas', caption: 'Con el modo coloreado apagado, el texto va en blanco. Aquí con c, j y qu marcadas.' },
      { src: 'assets/img/projects/syllables-2.webp', alt: 'Palabra semume con un color por vocal', caption: 'Modo coloreado: cada sílaba toma el color de su vocal.' },
      { src: 'assets/img/projects/syllables-3.webp', alt: 'Palabra guichagueko con las consonantes ch, k y gu marcadas', caption: 'Modo balanceado: evita repetir vocales dentro de la palabra.' }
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
    cardMeta: 'Python · PySide6 · Windows',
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
      youtubeId: 'H9UtC1su6jA',
      poster: { src: 'assets/img/projects/documorph-1.webp', alt: 'Vista previa de la demostración de DOCUmorph' }
    },
    visible: true,
    featured: true,
    order: 1
  }
];
