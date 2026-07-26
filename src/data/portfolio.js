export const projects = [
  {
    id: 'gesap',
    title: 'GESAP',
    subtitle: 'Sistema de Gestión de Atención a Pacientes',
    description: 'Sistema hospitalario para el MSPAS Guatemala con 3 microservicios aislados: API principal, servicio de auditoría y portal de pacientes. Cada servicio con su propia base de datos PostgreSQL. Deploy con Docker + Nginx + Cloudflare Tunnel en gesap.lat.',
    tech: ['NestJS', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Socket.io', 'Docker', 'Nginx', 'Cloudflare'],
    features: [
      '3 microservicios con bases de datos aisladas',
      'Auditoría automática con interceptor global',
      'Portal de pacientes con autoregistro',
      'Socket.io para sesiones en tiempo real',
      'JWT + bcrypt + Helmet + Rate limiting',
      'Deploy producción: Docker + Nginx + Cloudflare Tunnel'
    ],
    github: 'https://github.com/Jcraxker/GESAP',
    date: 'Jun 2026',
    role: 'Backend Developer',
    status: 'Completado'
  },
  {
    id: 'kinal-gesap',
    title: 'KINAL GESAP',
    subtitle: 'Sistema Hospitalario Escolar',
    description: 'Adaptación de GESAP para la enfermería del Instituto Kinal. 3 SPAs (admin, enfermero, alumno) consumiendo una sola API NestJS. 4 roles con RBAC declarativo, alertas en tiempo real y deploy con Nginx + Cloudflare Tunnel en kinal.gesap.lat. Desarrollado en 12 días para Expo.',
    tech: ['NestJS', 'React', 'Prisma', 'PostgreSQL', 'Tailwind', 'Socket.io', 'Docker', 'Nginx'],
    features: [
      '4 roles: Super Coordinador, Coordinador, Enfermero, Estudiante',
      '3 SPAs React independientes + 1 API NestJS',
      'Rate limiting: 100 req/min global, 5 req/min login',
      'Audit log automático con interceptor global',
      'LoginSession tracking + kick manual de sesiones',
      'Swagger/OpenAPI auto-generado en /api/docs',
      'Deploy: Docker + Nginx SSL + Cloudflare Tunnel'
    ],
    github: 'https://github.com/Jcraxker/KINAL-GESAP',
    date: 'Jun-Jul 2026',
    role: 'Full Stack Developer',
    status: 'Completado'
  },
  {
    id: 'novapay',
    title: 'NovaPay',
    subtitle: 'Sistema de Gestión Bancaria',
    description: 'Plataforma de servicios financieros con arquitectura de microservicios completa. Auth service con ASP.NET Core 8, APIs backend con Express, panel admin en React, portal de clientes y app móvil con React Native + Expo.',
    tech: ['ASP.NET Core 8', 'Node.js', 'Express 5', 'React', 'React Native', 'PostgreSQL', 'Docker'],
    features: [
      'Auth JWT con ASP.NET Core 8 + Entity Framework',
      'APIs REST con Express 5 + Sequelize',
      'Panel admin React + Vite + Tailwind + Zustand',
      'App móvil React Native + Expo 56',
      'Docker Compose orquestando 6 servicios'
    ],
    github: 'https://github.com/marcss-bnajera/NovaPay',
    date: 'Jun 2026',
    role: 'Full Stack Developer',
    status: 'Completado'
  },
  {
    id: 'bitego',
    title: 'Bite & Go',
    subtitle: 'Sistema de Gestión Gastronómica',
    description: 'API REST completa para restaurantes con 10 módulos CRUD: usuarios, restaurantes, eventos, mesas, productos, inventario, órdenes, items, recetas y reservas.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Docker', 'React'],
    features: [
      '10 módulos CRUD independientes',
      'Gestión de restaurantes y eventos gastronómicos',
      'Sistema de reservas con validación de disponibilidad',
      'Inventario de suministros con alertas',
      'Recetas vinculadas a productos'
    ],
    github: 'https://github.com/marcss-bnajera/Bite-GO',
    date: 'Jul 2026',
    role: 'Backend Developer',
    status: 'Completado'
  },
  {
    id: 'inventario',
    title: 'Sistema de Gestión de Inventario',
    subtitle: 'Monorepo con Microservicios',
    description: 'Sistema de inventario con auth en .NET 8, servicio de inventario con Express, servicio de alertas y reportes, y frontend con React + Vite.',
    tech: ['.NET 8', 'Express 5', 'React', 'Vite', 'MongoDB', 'PostgreSQL', 'Docker'],
    features: [
      'Auth service con .NET 8 + JWT',
      'CRUD productos con Express 5 + MongoDB',
      'Alertas stock bajo y agotado en tiempo real',
      'Reportes: top productos, categorías, resumen',
      'Frontend React + Zustand + Rutas protegidas'
    ],
    github: 'https://github.com/marcss-bnajera/sistema-gestion-inventario',
    date: 'Jul 2026',
    role: 'Backend Developer (Servicio B)',
    status: 'Completado'
  },
  {
    id: 'servicio-a',
    title: 'Servicio de Biblioteca',
    subtitle: 'API REST Monorepo',
    description: 'API REST completa para gestión de biblioteca con préstamos, devoluciones, control de usuarios y roles. Monorepo con service-auth (.NET) y service-library (Express).',
    tech: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'JWT', '.NET'],
    features: [
      'CRUD libros con filtros por categoría y disponibilidad',
      'Sistema de préstamos con fechas de vencimiento',
      'Control de devolución y disponibilidad',
      'Autenticación JWT con roles USER/ADMIN',
      'Rate limiting y manejo de errores centralizado'
    ],
    github: 'https://github.com/marcss-bnajera/servicio-A',
    date: 'Jul 2026',
    role: 'Backend Developer',
    status: 'Completado'
  },
  {
    id: 'pruebat',
    title: 'PruebaT Bot',
    subtitle: 'Automatización con IA',
    description: 'Bot de Selenium con Groq AI que resuelve exámenes en línea. Responde opción múltiple con data-val y preguntas abiertas con visión multimodal.',
    tech: ['Python', 'Selenium', 'Groq AI', 'Firefox', 'GeckoDriver', 'Pillow'],
    features: [
      'Automatización completa con Selenium + Firefox',
      'IA Groq para respuestas abiertas (texto + visión)',
      'Cache de respuestas correctas e incorrectas',
      'Persistencia de sesión con cookies',
      'Aprendizaje de patrones de éxito'
    ],
    github: 'https://github.com/Jcraxker/pruebaT-bot',
    date: '2026',
    role: 'Python Developer',
    status: 'Activo'
  }
]

export const skills = {
  frontend: [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 88 },
    { name: 'TypeScript', level: 75 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'React Native', level: 72 },
    { name: 'Vite', level: 85 }
  ],
  backend: [
    { name: 'Node.js', level: 92 },
    { name: 'Express', level: 90 },
    { name: 'NestJS', level: 82 },
    { name: 'ASP.NET Core', level: 75 },
    { name: 'REST APIs', level: 90 },
    { name: 'JWT Auth', level: 88 }
  ],
  database: [
    { name: 'PostgreSQL', level: 88 },
    { name: 'MySQL', level: 82 },
    { name: 'MongoDB', level: 86 },
    { name: 'Prisma ORM', level: 84 },
    { name: 'Sequelize', level: 80 },
    { name: 'Mongoose', level: 82 }
  ],
  automation: [
    { name: 'Claude Code', level: 95 },
    { name: 'Python', level: 88 },
    { name: 'Selenium', level: 90 },
    { name: 'OpenCode', level: 85 },
    { name: 'ChatGPT', level: 90 },
    { name: 'Gemini', level: 80 }
  ],
  devops: [
    { name: 'Docker', level: 88 },
    { name: 'Nginx', level: 82 },
    { name: 'Cloudflare', level: 80 },
    { name: 'Git', level: 92 },
    { name: 'Arch Linux', level: 90 },
    { name: 'Ubuntu Server', level: 78 }
  ]
}

export const experience = [
  {
    type: 'education',
    title: 'Desarrollo de Software',
    place: 'Fundación Kinal',
    period: '2023 — Presente',
    description: 'Formación técnica en desarrollo de software con enfoque en tecnologías web modernas, bases de datos y metodologías ágiles.'
  },
  {
    type: 'project',
    title: 'GESAP — Sistema Hospitalario MSPAS',
    place: 'Proyecto Final Variable I',
    period: 'Jun 2026',
    description: '3 microservicios NestJS con bases de datos PostgreSQL aisladas. Auditoría automática con interceptor global, sesiones en tiempo real con Socket.io, rate limiting, Helmet, JWT + bcrypt. Deploy con Docker + Nginx + Cloudflare Tunnel en gesap.lat.'
  },
  {
    type: 'project',
    title: 'KINAL GESAP — Expo Kinal 2026',
    place: 'Desarrollado en 12 días',
    period: 'Jun — Jul 2026',
    description: 'Adaptación de GESAP para enfermería escolar. 3 SPAs React + 1 API NestJS. 4 roles con RBAC declarativo, rate limiting (5 req/min login), audit log global, LoginSession tracking, Swagger docs. Nginx SSL + Cloudflare Tunnel en kinal.gesap.lat.'
  },
  {
    type: 'project',
    title: 'NovaPay — Sistema Bancario',
    place: 'Proyecto Final Variable II',
    period: 'Jun 2026',
    description: 'Sistema completo de microservicios con 6 servicios: auth (.NET), APIs backend (Node), panel admin (React), portal cliente (React), app móvil (React Native) y PostgreSQL.'
  },
  {
    type: 'project',
    title: 'Bite & Go',
    place: 'Proyecto Gastronómico',
    period: 'Jul 2026',
    description: 'API REST con 10 módulos CRUD para restaurantes: usuarios, eventos, mesas, productos, inventario, órdenes, recetas, reservas.'
  },
  {
    type: 'experience',
    title: 'Backend Developer',
    place: 'Sistema de Inventario',
    period: 'Jul 2026',
    description: 'Desarrollo del servicio de alertas y reportes con Express 5, MongoDB, JWT y consume datos del servicio de inventario.'
  },
  {
    type: 'project',
    title: 'PruebaT Bot — Automatización con IA',
    place: 'Proyecto Personal',
    period: '2026 — Presente',
    description: 'Bot de Selenium + Groq AI que resuelve exámenes en línea. Automatización completa con Python, visión multimodal y cache de patrones. Mi primer proyecto de automatización — nació de la pereza de hacer tareas repetitivas.'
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
      'Rol:       Full Stack Developer & AI Automation',
      'Ubicación: Guatemala',
      'GitHub:    github.com/Jcraxker',
      'Sistema:   Arch Linux (Hyprland)',
      'Stack:     Node.js / React / NestJS / PostgreSQL',
      'AI Tools:  Claude Code / OpenCode / ChatGPT / Gemini',
      'Deploy:    Docker + Nginx + Cloudflare Tunnel',
      'Domains:   Namecheap (gesap.lat, kinal.gesap.lat)',
      'Focus:     Microservicios, IA & Ciberseguridad',
      'Story:     Empecé por pereza, sigo por curiosidad',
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
      'Kernel:   React 19.1.0',
      'Uptime:   since 2023',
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
      '### Full Stack Developer & AI Automation',
      '',
      'Empecé a programar en 2do y 3er año de la secundaria',
      'por una razón simple: pereza. Trabajaba en un banco',
      'con tareas repetitivas y quise automatizarlas.',
      '',
      'Aprendí Python + Selenium para automatizar ese trabajo,',
      'y desde ahí no paré. Cuando llegó la IA, siempre me',
      'encantó aprender a usarla. Empecé con ChatGPT, luego',
      'Gemini, y más recientemente Claude, Claude Code y',
      'MiMo Code con OpenCode. Claude Code es lo que mejor',
      'se usar — lo uso para todo.',
      '',
      'Mi sistema predilecto es Arch Linux con Hyprland.',
      'Sé configurar Ubuntu Server con túnel inverso y',
      'Cloudflare Tunnel, Nginx como reverse proxy con SSL,',
      'y compré dominios en Namecheap para mis proyectos.',
      '',
      'Me interesa sobre todo la ciberseguridad y las',
      'vulnerabilidades de la IA si no se le especifica',
      'bien qué hacer. Por eso uso tantos .md de memoria.',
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
      'drwxr-xr-x  jack  resume.pdf',
      '-rw-r--r--  jack  README.md',
      '-rw-r--r--  jack  .vimrc',
      ''
    ]
  }
}
