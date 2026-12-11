// Contenido publicado en la landing. Los fragmentos entre **dobles asteriscos**
// se resaltan al renderizar (ver src/components/Rich.astro).

export interface Ref {
  label: string;
  href: string;
}

export type Status = 'Mergeado' | 'Completado' | 'Propuesta';

const jira = (key: string): Ref => ({ label: key, href: `https://pormel.atlassian.net/browse/${key}` });
const pr = (id: number, repo = 'axis-composable-design-system', label = `PR #${id}`): Ref => ({
  label,
  href: `https://github.com/pormeldev/${repo}/pull/${id}`,
});
const confluence = (label: string, page: number): Ref => ({
  label,
  href: `https://pormel.atlassian.net/wiki/spaces/GCP/pages/${page}`,
});

export const navigation = [
  { id: 'perfil', label: 'Sobre mí' },
  { id: 'motivacion', label: 'Motivación' },
  { id: 'contribuciones', label: 'Contribuciones' },
  { id: 'iniciativas', label: 'Iniciativas' },
  { id: 'enfoque', label: 'Cómo trabajo' },
  { id: 'trayectoria', label: 'Trayectoria' },
];

export const portfolio = {
  team: 'Axis',
  name: 'Nicolás García',
  role: 'Desarrollador frontend en Pormel',
  description:
    'Consumidor y contribuidor de Axis desde los proyectos en los que trabajo. Contribuciones al Design System, iniciativas para desarrolladores, IA aplicada y decisiones de arquitectura frontend.',

  hero: {
    thesis: 'Me interesa lo que hay detrás de una interfaz: la lógica que la sostiene y las decisiones que permiten que le sirva a más de un equipo.',
    description:
      'Antes de Pormel trabajé 4–5 años como Frontend Engineer, y desde febrero de 2026 desarrollo en Pormel, sobre todo con React, Next.js y TypeScript. Lo que más disfruto es cuando un problema me obliga a investigar: entender cómo funciona una librería por dentro, **reproducir el error de forma aislada** y decidir **dónde conviene resolverlo**. Ese camino me llevó de usar Axis a contribuir a su Design System, y en paralelo sigo explorando la IA aplicada, que integro en proyectos desde 2023.',
    imageAlt: 'Estructuras metálicas superpuestas atravesadas por un plano de color.',
  },

  highlights: [
    { label: 'Capacidad técnica', title: 'Resolví en Axis una limitación de React Aria con tablas agrupadas', href: '#caso-table' },
    { label: 'Iniciativa propia', title: 'Desarrollé un servidor MCP para que los agentes de IA lean Bitbucket', href: '#mcp' },
    { label: 'Soluciones colectivas', title: 'Mejoras al Design System pensadas para todos sus consumidores', href: '#contribuciones' },
    { label: 'IA aplicada', title: 'Integro modelos de IA en proyectos desde 2023', href: '#ia' },
  ],

  motivation: {
    statement:
      'Mi interés por Axis no nace del llamado: nace de **usarlo en proyectos reales y de contribuir a su evolución**.',
    points: [
      {
        title: 'Lo que veo como consumidor',
        text: 'Usar una librería en proyectos reales muestra lo que no siempre aparece al diseñarla: datos inesperados, estados intermedios, cambios de contexto o casos de accesibilidad. **Esas situaciones son las que más me enseñaron** sobre cómo debería comportarse un componente compartido.',
      },
      {
        title: 'Lo que me atrae',
        text: 'Pasar de resolver la necesidad de un proyecto a pensar en todos los que van a usar la solución. Me atrae diseñar APIs claras, decidir qué conviene generalizar y qué no, y **sumar capacidades sin perjudicar a quienes ya las consumen**. Es un tipo de problema donde el criterio pesa tanto como el código.',
      },
      {
        title: 'Lo que quiero aportar',
        text: 'Además de código, una forma de trabajar y de pensar las herramientas del equipo:',
        items: [
          'Patrones que permitan **extender sin romper contratos públicos** ni acoplarse a un proyecto particular.',
          'La mirada de quien usa Axis en proyectos reales y detecta dónde puede mejorar.',
          'Experiencia en IA para **automatizar procesos**, darles mejor contexto a los agentes y **proponer ideas** que mejoren cómo trabajamos.',
          'Revisiones y documentación que dejen criterio escrito para el resto del equipo.',
        ],
      },
    ],
  },

  contributions: {
    intro:
      'Cada mejora que llevé a Axis empezó como un problema en un proyecto real. No busco cambiar la librería por cada necesidad particular: busco detectar **cuándo una mejora aporta valor a todo el ecosistema**.',
    method: [
      { title: 'Detectar', text: 'El problema aparece mientras desarrollo un proyecto.' },
      { title: 'Ubicar', text: '¿Es del proyecto, de Axis o de una dependencia externa?' },
      { title: 'Reproducir', text: 'Lo aíslo dentro del Design System.' },
      { title: 'Evaluar', text: '¿Alcanza con lo que existe? ¿Un workaround suma complejidad?' },
      { title: 'Acordar', text: 'Comparto el hallazgo con el equipo de Axis y decidimos si conviene una solución transversal.' },
      { title: 'Implementar', text: 'Sin breaking changes y preservando los comportamientos existentes.' },
    ],
    table: {
      id: 'caso-table',
      eyebrow: 'Caso principal · React Aria y React Stately',
      title: 'Table · Encabezados agrupados',
      summary:
        'Uno de los problemas más difíciles que investigué. **No lo resolví con un parche en el proyecto: lo resolví en Axis**, para todos los proyectos que usan Table.',
      steps: [
        {
          label: 'Síntoma',
          text: 'Las tablas con encabezados agrupados terminaban con conteos inconsistentes de columnas y celdas al limpiar filtros, cambiar de región o hidratar. Una reproducción llegó a reportar **165 columnas para 52 celdas**.',
        },
        {
          label: 'Investigación',
          text: 'Durante un período prolongado estudié la colección interna de React Aria, su documentación y reportes de otros desarrolladores. **Reproduje cada escenario de forma aislada**, también con SSR.',
        },
        {
          label: 'Causa',
          text: 'React Aria Components tenía una **limitación conocida** con la estructura agrupada que necesitábamos. Los workarounds en el proyecto no la resolvían de forma sostenible.',
        },
        {
          label: 'Decisión',
          text: 'Sumé a Axis un motor con **React Stately y hooks de React Aria** para las tablas agrupadas. Las tablas planas siguen con React Aria Components y **ambas comparten la API pública de Table**.',
        },
      ],
      criteria: ['SSR', 'Hidratación', 'StrictMode', 'Ordenamiento', 'Columnas fijas', 'Acciones', 'Accesibilidad'],
      engines: [
        { title: 'Tablas planas', engine: 'React Aria Components', key: false },
        { title: 'Encabezados agrupados', engine: 'React Stately + hooks de React Aria', key: true },
      ],
      status: 'Mergeado' as Status,
      refs: [pr(199), jira('AXIS-869')],
    },
    badge: {
      id: 'caso-badge',
      eyebrow: 'Diseño de API · Retrocompatibilidad',
      title: 'Badge · Tokens de color',
      summary:
        'Algunos casos necesitaban combinaciones de colores del theme que los presets de Badge no cubrían. En lugar de estilos particulares o un componente paralelo, **extendí la API existente**.',
      points: [
        'Nueva prop **colorTokens** para fondo, borde, texto y complemento.',
        'Precedencia predecible; el complemento hereda el color del texto si no se define.',
        'Reutiliza el normalizador de tokens. **La API basada en color sigue funcionando igual.**',
      ],
      precedence: ['colorTokens', 'color', 'gray'],
      status: 'Mergeado' as Status,
      refs: [pr(192), jira('AXIS-798')],
    },
    more: [
      {
        area: 'Accesibilidad',
        title: 'Checkbox · Foco sin saltos de scroll',
        text: 'Corregí un desplazamiento inesperado al enfocar un Checkbox dentro de un contenedor con scroll, sin pedir cambios a los consumidores.',
        status: 'Mergeado' as Status,
        refs: [pr(196), jira('AXIS-808')],
      },
      {
        area: 'SSR',
        title: 'Table · Hidratación consistente',
        text: 'Investigué y corregí desplazamientos en la configuración de columnas durante la hidratación, que afectaban anchos y columnas fijas.',
        status: 'Completado' as Status,
        refs: [jira('AXIS-796')],
      },
      {
        area: 'Rendimiento',
        title: 'Layout · Contexto estable',
        text: 'Estabilicé las actualizaciones del contexto de layout para evitar renderizados innecesarios.',
        status: 'Mergeado' as Status,
        refs: [pr(133), jira('AXIS-806')],
      },
      {
        area: 'Testing',
        title: 'Tabs · Contrato de pruebas',
        text: 'Expuse testId como data-testid en Tabs y TabList, preservando la identificación de sus elementos hijos.',
        status: 'Mergeado' as Status,
        refs: [pr(198), jira('AXIS-797')],
      },
      {
        area: 'Composición',
        title: 'Carousel · Slides personalizados',
        text: 'Agregué soporte para contenido propio dentro de cada slide.',
        status: 'Mergeado' as Status,
        refs: [pr(134), jira('AXIS-809')],
      },
      {
        area: 'Seguridad',
        title: 'Dependencias vulnerables',
        text: 'Analicé dependencias directas y transitivas, versiones y advisories de las librerías frontend, y propuse su remediación. Actualicé json-diff-kit, limpié dependencias sin uso y actualicé las de Commit Conventions.',
        status: 'Completado' as Status,
        refs: [jira('AXIS-758'), jira('AXIS-759'), pr(176), pr(46, 'commit-conventions', 'Commit Conventions #46')],
      },
      {
        area: 'Observabilidad',
        title: 'Metadata funcional y logs HTTP',
        text: 'A partir del manejo de errores que trabajamos en los proyectos, propuse propagar endpointName y actionId en el cliente HTTP y un publicador de logs alineado al estándar del cliente.',
        status: 'Propuesta' as Status,
        refs: [jira('AXIS-916'), jira('AXIS-910')],
      },
    ],
  },

  initiatives: {
    intro:
      'Además de las contribuciones al Design System, impulso y acompaño iniciativas que mejoran **cómo trabajamos los desarrolladores**.',
    mcp: {
      id: 'mcp',
      status: 'Iniciativa propia',
      title: 'MCP para Bitbucket',
      lead:
        'Me adelanté a una necesidad del equipo. En proyectos anteriores usaba la integración de GitHub con ChatGPT para consultar el repositorio. Al pasar a proyectos que trabajan con Bitbucket, **perdí ese contexto y no existía una integración equivalente**.',
      text:
        '**Propuse y desarrollé un servidor MCP** de solo lectura que les da a los agentes de IA contexto del código y de las revisiones: una pregunta sobre un cambio puede apoyarse en el diff y en la conversación del pull request.',
      flow: ['Bitbucket', 'Servidor MCP · solo lectura', 'Agentes de IA'],
      capabilities: ['Repositorios', 'Ramas', 'Código', 'Pull requests', 'Diffs', 'Comentarios'],
      outcomes: [
        'Lo presenté internamente con sus posibilidades.',
        'Pensado para varios proyectos; algunos quedaron pendientes por restricciones de acceso.',
      ],
    },
    others: [
      {
        status: 'Contribución',
        title: 'Global Context Frontend',
        text: 'Participo en la gobernanza y estandarización del frontend: aplico sus lineamientos en los proyectos en los que trabajo y presento avances. **Aporté reglas para analizar y resolver hallazgos de React Doctor**, contemplando falsos positivos para no forzar cambios innecesarios.',
        refs: [pr(52, 'global-context-frontend')],
      },
      {
        status: 'Investigación y propuesta',
        title: 'Global Context Platform',
        text: 'Investigo cómo darles a los agentes de IA **conocimiento actualizado sobre Axis**. Evalué AWS Bedrock y Knowledge Bases (indexación, embeddings, bases vectoriales y retrieval) para reducir trabajo manual, junto a las propuestas de otros integrantes del equipo.',
        refs: [confluence('FSD de GCP', 1660420105), confluence('Propuesta sobre Bedrock', 1670840327)],
      },
    ],
    ai: {
      id: 'ia',
      eyebrow: 'Desde 2023',
      title: 'IA aplicada en proyectos, no solo como asistente',
      lead:
        'Integro modelos de IA en aplicaciones y sistemas desde 2023. **Esa experiencia es la que llevo a las iniciativas de contexto de Pormel.**',
      items: [
        'Servicios y aplicaciones con modelos integrados por API',
        'Generación de análisis y documentos mediante prompting',
        'Asistentes con información de negocio mediante RAG',
        'Asistentes conversacionales integrados con WhatsApp y Chatwoot',
        'Embeddings, bases vectoriales y recuperación semántica',
        'Investigación de modelos, fine-tuning, inferencia y patrones de diseño para IA',
      ],
    },
  },

  approach: {
    lead: 'Cada principio tiene un ejemplo real detrás. Prefiero reutilizar lo que existe, evitar abstraer por anticipación y equilibrar la calidad técnica con los tiempos de entrega.',
    principles: [
      {
        title: 'Resolver en el lugar adecuado',
        text: 'Un problema que aparece en un proyecto no siempre se resuelve en ese proyecto. Si la causa está en una librería compartida, **evalúo una solución general en vez de un parche local**.',
        evidence: { label: 'Table agrupada', href: '#caso-table' },
      },
      {
        title: 'Extender sin romper',
        text: 'Sumo capacidades con **contratos públicos estables**, para que quien ya usa un componente no tenga que adaptar su código.',
        evidence: { label: 'Badge · colorTokens', href: '#caso-badge' },
      },
      {
        title: 'Compartir comportamiento, no reglas de negocio',
        text: 'Trabajé sobre un **orquestador común para buscadores de detalle**: estados, concurrencia, reintentos y feedback compartidos; cada búsqueda conserva sus reglas. Se diseñó para que una respuesta obsoleta no altere el formulario.',
        evidence: { label: 'Buscadores de detalle' },
      },
      {
        title: 'Separar responsabilidades',
        text: 'En una **arquitectura de manejo de errores** separamos transporte, interpretación y presentación: contrato AppError, códigos HTTP y funcionales normalizados, mensajes seguros y traducidos. De ahí surgieron las propuestas de observabilidad.',
        evidence: { label: 'Manejo de errores, adopción incremental' },
      },
      {
        title: 'Revisar a fondo y dejar criterio escrito',
        text: 'En una revisión busco regresiones, permisos, accesibilidad, concurrencia y duplicación. **Dejo comentarios reproducibles y accionables**, distingo lo necesario de lo deseable y vuelvo a revisar después de las correcciones.',
        evidence: { label: 'Revisión de PRs y documentación técnica' },
      },
    ],
  },

  career: [
    {
      title: 'Frontend Engineer',
      period: '4–5 años · antes de Pormel',
      text: 'Construí aplicaciones web, dashboards, sistemas de gestión, librerías de componentes e integraciones, siempre buscando **entender el negocio antes que la herramienta**. Me muevo entre consumir y extender librerías compartidas, sumo IA aplicada para automatizar procesos y me gusta que **cada decisión técnica justifique su complejidad**.',
    },
    {
      title: 'Desarrollador frontend · Pormel',
      period: 'Desde febrero de 2026',
      text: 'Desarrollo frontend en proyectos con necesidades muy distintas, **como consumidor y contribuidor de Axis**.',
      groups: [
        { label: 'Proyectos', items: ['Oficina Virtual', 'TDR', 'SDR'] },
        { label: 'Iniciativas', items: ['GCF', 'GCP', 'MCP para Bitbucket'] },
      ],
    },
    {
      title: 'Próximo paso: Axis',
      text: 'Construir componentes, librerías y soluciones transversales que permitan a otros equipos construir mejores proyectos.',
      next: true,
    },
  ],

  skills: [
    { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'Storybook'] },
    { title: 'Arquitectura', items: ['Patrones de diseño', 'SOLID', 'Composición', 'Adapters', 'Providers', 'Contratos tipados', 'Server Actions', 'SSR, CSR e hidratación'] },
    { title: 'Estado y datos', items: ['Zustand', 'Redux', 'Context API', 'Zod', 'Persistencia', 'Caché', 'Concurrencia'] },
    { title: 'Backend e integraciones', items: ['Node.js', 'NestJS', 'PHP', 'WordPress', 'MySQL', 'APIs REST'] },
    {
      title: 'Inteligencia artificial',
      items: ['OpenAI APIs', 'Prompting', 'RAG', 'MCP', 'Embeddings', 'Bases vectoriales', 'Inferencia', 'Sistemas de gobernanza'],
      exploring: ['Fine-tuning', 'AWS Bedrock', 'AgentCore'],
    },
    { title: 'Calidad y herramientas', items: ['Jest', 'Biome', 'ESLint', 'SonarLint', 'React Doctor', 'pnpm', 'Git', 'GitHub', 'Bitbucket', 'Jira', 'Confluence', 'Figma'] },
  ] as { title: string; items: string[]; exploring?: string[] }[],
};

export interface CaseStudy {
  slug: string;
  title: string;
  discipline: string;
  summary: string;
  diagram: {
    title: string;
    description: string;
    nodes: string[];
  } & ({ kind: 'flow' } | { kind: 'signals'; destination: string });
  sections: { title: string; description: string }[];
}
