export const projects = [
  {
    id: 'puente',
    title: 'Puente Monitoring Dashboard',
    subtitle: 'Fundación Puente (Contexto) · Prácticas profesionales',
    description: 'Dashboard web que reemplazó el reporte manual en Excel con macros (17–45 min por reporte) del Área de Monitoreo y Evaluación. Sincroniza actividades desde KoBoToolbox y está en producción para el equipo de la ONG.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Tailwind CSS', 'JWT', 'Vercel', 'Neon'],
    features: [
      'Sincronización incremental con KoBoToolbox (4,300+ actividades)',
      'Roles monitor, gestor y técnico validados en el servidor',
      'Viáticos por corte 16–15 y constancias PDF con folio',
      'JWT, rate limiting y 7 migraciones SQL'
    ],
    github: null,
    date: 'Ago–Oct 2026',
    role: 'Desarrollador Backend / Fullstack',
    status: 'En producción'
  },
  {
    id: 'ascra',
    title: 'Ascra',
    subtitle: 'App Android de entrenamiento y nutrición',
    description: 'App Flutter local-first para registrar entrenamiento y nutrición, en prueba cerrada. Más de 450 pruebas automatizadas, 20 versiones de esquema migradas, servicio nativo en Kotlin y actualizaciones verificadas con SHA-256.',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'Kotlin', 'Cloudflare Workers'],
    features: [
      'Más de 450 pruebas automatizadas',
      'Servidor de IA en Cloudflare Workers con cuota y consentimiento',
      'Actualizaciones propias verificadas con SHA-256'
    ],
    github: 'https://github.com/Jcraxker/ascra-releases',
    linkLabel: 'Descargar APK',
    date: 'Oct 2026 – hoy',
    role: 'Proyecto propio',
    status: 'En prueba'
  },
  {
    id: 'kinal-gesap',
    title: 'KINAL-GESAP',
    subtitle: 'Sistema de enfermería escolar · Instituto Kinal',
    description: 'Evolución de GESAP tras meses de desarrollo. Una API NestJS y 3 aplicaciones React por rol (administración, enfermería, alumnos), presentado en Expo Kinal 2026 y en gestión para uso institucional.',
    tech: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'React', 'Tailwind', 'Socket.io', 'Docker'],
    features: [
      '4 roles con permisos declarativos',
      'Auditoría automática y control de sesiones',
      'Alertas en tiempo real y Swagger'
    ],
    github: 'https://github.com/Jcraxker/KINAL-GESAP',
    date: 'Feb–Jul 2026',
    role: 'Full Stack Developer',
    status: 'Piloto'
  },
  {
    id: 'fedefut',
    title: 'FEDEFUT Licencias',
    subtitle: 'Consultoría · Migración de datos y auditoría',
    description: 'Migración de más de 4,700 registros históricos de Excel a PostgreSQL (en producción), corrección de un mapeo que afectaba a 6,714 registros y auditoría de seguridad con 23 vulnerabilidades documentadas.',
    tech: ['PostgreSQL', 'Python', 'PHP', 'Docker'],
    features: [
      'Normalización de fechas, estados y catálogos',
      '23 vulnerabilidades, 15 malas prácticas y 8 problemas de integridad'
    ],
    github: null,
    date: '2026',
    role: 'Consultor independiente',
    status: 'En producción'
  },
  {
    id: 'adk',
    title: 'Revisor de viáticos multiagente',
    subtitle: 'Google ADK + Gemini · Gobernanza',
    description: 'Coordinador y 3 subagentes (validación, riesgo y redacción) con reglas deterministas: los agentes proponen, las reglas y una persona deciden. Guardrails por callbacks, confirmación humana y auditoría de cada decisión.',
    tech: ['Python', 'Google ADK', 'Gemini'],
    features: [],
    github: null,
    date: 'Dic 2026',
    role: 'Proyecto propio',
    status: 'En desarrollo'
  },
  {
    id: 'gesap',
    title: 'GESAP',
    subtitle: 'Gestión de atención a pacientes',
    description: 'Servicios en NestJS con Prisma y PostgreSQL, portal de pacientes, tiempo real con Socket.io y registro de auditoría.',
    tech: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Socket.io'],
    features: [],
    github: null,
    date: 'Mar–Jun 2026',
    role: 'Full Stack Developer',
    status: 'Completado'
  }
]

export const skills = {
  'en producción': ['JavaScript', 'TypeScript', 'Node.js', 'Express', 'NestJS', 'React', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Flutter / Dart', 'Docker', 'Git / GitHub', 'Linux', 'Vercel'],
  'he usado': ['.NET', 'MongoDB', 'MySQL', 'PHP', 'Python', 'Kotlin', 'Nginx', 'Cloudflare', 'Postman'],
  'IA aplicada': ['Claude Code', 'OpenCode', 'Codex', 'Antigravity', 'Gemini API', 'Claude', 'ChatGPT', 'DeepSeek', 'MiMo', 'Google ADK'],
  'seguridad y redes': ['pfSense', 'Squid', 'WireGuard', 'Segmentación / DMZ', 'Hardening Windows 11', 'tcpdump', 'Helmet / CORS', 'RBAC', 'GRC · PCI DSS · SOC 2']
}

export const experience = [
  {
    type: 'experience',
    title: 'Desarrollador Backend / Fullstack y soporte IT',
    place: 'Fundación Puente (Contexto) · Prácticas profesionales, 400 h',
    period: 'Ago — Oct 2026',
    description: 'Dashboard de monitoreo en producción: sincronización con KoBoToolbox, permisos por rol en el servidor, viáticos por corte 16–15 y constancias PDF. Soporte técnico y mantenimiento de equipos.'
  },
  {
    type: 'certification',
    title: 'Certificación de Ciberseguridad',
    place: 'Escuela Técnica Superior Kinal',
    period: 'Nov 2026',
    description: 'Proyecto final en laboratorio: red segmentada de un procesador de pagos con pfSense, Squid, WireGuard y Windows 11 endurecido (18/18 pruebas). Políticas, SOP, Risk Assessment y mapeo contra PCI DSS y SOC 2.'
  },
  {
    type: 'education',
    title: 'Perito y Técnico en Informática',
    place: 'Centro Educativo Técnico Laboral Kinal',
    period: 'Graduado, nov 2026',
    description: 'Formación técnica en desarrollo de software, bases de datos, redes y soporte.'
  },
  {
    type: 'experience',
    title: 'Consultoría independiente — FEDEFUT',
    place: 'Sistema de licencias',
    period: '2026',
    description: 'Migración de más de 4,700 registros de Excel a PostgreSQL y auditoría de seguridad del sistema.'
  },
  {
    type: 'project',
    title: 'Hackathons',
    place: 'Build & Pitch UVG · Shipaton OpenIA 2',
    period: 'Sep — Nov 2026',
    description: 'Prototipos construidos en un día con equipo: un sistema de alertas de emergencia en tiempo real y un tutor de idiomas con IA.'
  }
]

export const terminalCommands = {
  help: {
    description: 'Mostrar comandos disponibles',
    output: [
      '╔══════════════════════════════════════════════╗',
      '║           COMANDOS DISPONIBLES               ║',
      '╠══════════════════════════════════════════════╣',
      '║  help      — Mostrar esta ayuda             ║',
      '║  about     — Sobre mí                       ║',
      '║  skills    — Habilidades técnicas            ║',
      '║  projects  — Mis proyectos                   ║',
      '║  experience— Experiencia y educación         ║',
      '║  contact   — Información de contacto         ║',
      '║  neofetch  — Info del sistema                ║',
      '║  clear     — Limpiar terminal                ║',
      '║  whoami    — ¿Quién soy?                     ║',
      '║  ls        — Listar archivos                 ║',
      '║  cat [file]— Ver contenido de archivo        ║',
      '╚══════════════════════════════════════════════╝'
    ]
  },
  whoami: {
    description: '¿Quién soy?',
    output: [
      'jack@portfolio ~ $ whoami',
      '',
      'Nombre:    Jack Fallas',
      'Rol:       Desarrollador Fullstack · IA aplicada',
      'Ubicación: Guatemala',
      'GitHub:    github.com/Jcraxker',
      'Sistema:   Arch Linux (Hyprland)',
      'Stack:     Node.js / React / NestJS / PostgreSQL / Flutter',
      'AI Tools:  Claude Code / OpenCode / Gemini / Google ADK',
      'Deploy:    Docker / Vercel / Neon / Cloudflare',
      'Cert:      Ciberseguridad — ETS Kinal (2026)',
      'Focus:     Fullstack, agentes de IA y seguridad',
      'Story:     Empecé automatizando, sigo construyendo',
      ''
    ]
  },
  neofetch: {
    description: 'Info del sistema',
    output: [
      'jack@portfolio',
      '──────────────────────────',
      'OS:       Arch Linux x86_64 (Hyprland)',
      'Host:     Portfolio Web',
      'Kernel:   React 19',
      'Uptime:   since 2021',
      'Shell:    bash 5.2',
      'Terminal: portfolio-terminal',
      'CPU:      Full Stack Brain @∞ GHz',
      'Memory:   128GB DDR5 (de café)',
      '',
      '███████████████████████',
      ''
    ]
  },
  about: {
    description: 'Sobre mí',
    output: [
      'jack@portfolio ~ $ cat about.md',
      '',
      '## Jack Fallas',
      '### Desarrollador Fullstack · IA aplicada',
      '',
      'Desarrollador fullstack y Perito y Técnico en Informática',
      '(Kinal, 2026), certificado en ciberseguridad.',
      '',
      'Empecé automatizando tareas repetitivas con Python y',
      'desde ahí no paré. Hoy construyo sistemas completos:',
      'un dashboard en producción para Fundación Puente, un',
      'sistema de enfermería escolar para Kinal y Ascra, una',
      'app Android con más de 450 pruebas automatizadas.',
      '',
      'Uso IA a diario como herramienta de ingeniería: Claude',
      'Code, OpenCode, Gemini y Google ADK. Reviso y entiendo',
      'todo lo que entra al código.',
      '',
      'Mi sistema es Arch Linux con Hyprland.',
      '',
      'Filosofía: "Automatiza lo aburrido, aprende lo nuevo,',
      'y siempre pregunta: ¿qué puede salir mal?"',
      ''
    ]
  },
  ls: {
    description: 'Listar archivos',
    output: [
      'jack@portfolio ~ $ ls -la',
      '',
      'drwxr-xr-x  jack  about.md',
      'drwxr-xr-x  jack  skills.json',
      'drwxr-xr-x  jack  projects/',
      'drwxr-xr-x  jack  experience.log',
      'drwxr-xr-x  jack  contact.info',
      '-rw-r--r--  jack  README.md',
      '-rw-r--r--  jack  .vimrc',
      ''
    ]
  }
}
