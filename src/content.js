// All the words on the site, in English and Spanish.
// To change your text, edit it here — the components read from this file.

export const LINKS = {
  email: 'ajuvera@umich.edu',
  linkedin: 'https://www.linkedin.com/in/amandajuvera/',
  github: 'https://github.com/amandajuvera',
}

export const TEXT = {
  en: {
    lang: 'español',
    tagline: 'software engineer\ncomputer science @ umich',
    status: 'graduating dec 2026 · ann arbor, mi',
    resume: 'resume',
    resumeLabel: 'Resume (PDF)',
    langLabel: 'Ver el sitio en español',
    close: 'Close window',
    nav: 'Main',
    tabs: { about: 'About me', work: 'Work', skills: 'Skills', projects: 'Projects', ask: 'Ask me' },
    smilingAlt: 'Amanda Juvera smiling, sitting in a black off-the-shoulder top',

    aboutTitle: 'about me',
    about: [
      'Hi, I’m Amanda, a senior at the University of Michigan studying Computer Science (BS) interested in software engineering.',
      'Outside of technology, I love fashion, painting, dystopian storytelling, weightlifting and traveling.',
      'Feel free to reach out!',
    ],
    backAlt: 'Amanda from behind, hands on hips, in a black top and dark jeans',

    workTitle: 'work experience',
    moreHint: 'click a row to read more',
    jobs: [
      ['oracle cloud infrastructure', 'software engineer intern', 'Redesigned how OCI’s vulnerability scanner handles SmartNIC artifacts that bundle several filesystems, building the per-filesystem scanning pipeline in Java. It eliminated 700+ false-positive alerts and surfaced 1,000+ real vulnerabilities that had been missed.'],
      ['bananza marketing', 'software engineer intern', 'Built an automated Python ETL pipeline that syncs 20+ social media metrics per client nightly from the LiveDune API into Notion, plus a dashboard template used for all 50+ clients, saving analysts 5+ hours a week.'],
      ['retrospect av', 'software engineer intern', 'Built a Python/OpenCV pipeline that classifies traffic light states in blurry video at 95% accuracy and integrated it into RiskEngine, an autonomous vehicle safety tool, replacing 10+ hours a week of manual footage review.'],
      ['university of michigan, maldonado lab', 'undergraduate research assistant', 'Worked with chemistry researchers to automate a Scanning Electrochemical Probe Microscopy (SECM) instrument, writing LabVIEW software with FPGA controls and IMAQ image acquisition that cut manual experiment time by 50%.'],
      ['university of michigan, computer science department', 'computer science mentor', 'Mentored 20+ computer science students, finding each one’s learning gaps and adapting explanations and debugging strategies so they could solve problems on their own.'],
    ],

    projectsTitle: 'projects',
    projects: [
      ['multi-threaded network file server', 'C++, TCP', 'A concurrent, crash-consistent file server for many simultaneous users and nested directories, using fine-grained reader-writer locks with hand-over-hand traversal and ordered disk writes that keep metadata consistent.'],
      ['virtual memory manager', 'C++', 'A demand-paged virtual memory system with swap- and file-backed pages, copy-on-write fork() and clock page replacement, designed to minimize disk I/O and page copies.'],
      ['thread library', 'C++', 'A preemptive, kernel-level thread library supporting multiple CPUs via timer interrupts, with context switching, mutexes, condition variables, and FIFO scheduling with CPU suspend/resume.'],
      ['sharded paxos key/value store', 'Go', 'A fault-tolerant sharded key/value store with Paxos-replicated groups, a shard master for configuration and load balancing, and atomic two-phase shard handoff that stays linearizable during reconfiguration.'],
      ['personal website', 'React, JavaScript, CSS', 'This site: React and Vite, binary art converted from my own drawings, draggable accessible windows, English/Spanish, and automatic deployment with GitHub Actions.'],
    ],

    skillsTitle: 'skills',
    skills: [
      ['languages', ['c++', 'java', 'python', 'javascript', 'swiftui', 'html', 'tailwind css', 'css', 'julia', 'r']],
      ['technologies / frameworks', ['react', 'next.js', 'node.js', 'pandas', 'scikit-learn', 'flask', 'docker', 'kubernetes', 'supabase', 'postgresql']],
      ['developer tools', ['github', 'vscode', 'xcode', 'vim', 'figma']],
    ],
    soon: 'This window is still being designed.',

    askTitle: 'ask me anything',
    askIntro: 'Hi! I’m an AI assistant that knows about Amanda’s work. Try: “What did she build at Oracle?”',
    askLabel: 'Your question',
    askEmpty: 'Type a question first.',
    askPlaceholder: 'Type a question…',
    askSend: 'Send',
    askThinking: 'thinking…',
    askOpened: 'opened {x}',
    askSwitched: 'switched to English',
    askSwitchedEs: 'switched to Spanish',
    askEmailLink: 'Open email draft',
    askError: 'Something went wrong. Please try again in a moment.',
    askLimit: 'That’s a lot of questions! Please try again in a few minutes.',
    askOffline: 'The assistant isn’t connected yet.',
    askNote: 'AI answers can be wrong — double-check with Amanda.',
    closeAsk: 'Close assistant',
  },

  es: {
    lang: 'english',
    tagline: 'ingeniera de software\nciencias de la computación @ umich',
    status: 'me gradúo en dic. 2026 · ann arbor, mi',
    resume: 'currículum',
    resumeLabel: 'Currículum (PDF)',
    langLabel: 'View the site in English',
    close: 'Cerrar ventana',
    nav: 'Principal',
    tabs: { about: 'Sobre mí', work: 'Experiencia', skills: 'Habilidades', projects: 'Proyectos', ask: 'Pregúntame' },
    smilingAlt: 'Amanda Juvera sonriendo, sentada, con una blusa negra de hombros descubiertos',

    aboutTitle: 'sobre mí',
    about: [
      'Hola, soy Amanda, estudiante de último año en la Universidad de Michigan. Estudio Ciencias de la Computación (BS) y me interesa la ingeniería de software.',
      'Fuera de la tecnología, me encantan la moda, la pintura, las historias distópicas, el levantamiento de pesas y viajar.',
      '¡No dudes en escribirme!',
    ],
    backAlt: 'Amanda de espaldas, con las manos en la cintura, con blusa negra y jeans oscuros',

    workTitle: 'experiencia laboral',
    moreHint: 'haz clic en una fila para leer más',
    jobs: [
      ['oracle cloud infrastructure', 'pasante de ingeniería de software', 'Rediseñé cómo el escáner de vulnerabilidades de OCI analiza los artefactos SmartNIC que incluyen varios sistemas de archivos, construyendo en Java el proceso de escaneo por sistema de archivos. Eliminó más de 700 falsas alertas y detectó más de 1.000 vulnerabilidades reales que antes pasaban desapercibidas.'],
      ['bananza marketing', 'pasante de ingeniería de software', 'Construí un proceso ETL automatizado en Python que cada noche sincroniza más de 20 métricas de redes sociales por cliente desde la API de LiveDune hacia Notion, y una plantilla de panel usada para los más de 50 clientes, ahorrando a los analistas más de 5 horas por semana.'],
      ['retrospect av', 'pasante de ingeniería de software', 'Construí un sistema en Python/OpenCV que clasifica el estado de los semáforos en video borroso con 95% de precisión y lo integré en RiskEngine, una herramienta de seguridad para vehículos autónomos, reemplazando más de 10 horas semanales de revisión manual.'],
      ['universidad de michigan, laboratorio maldonado', 'asistente de investigación de pregrado', 'Trabajé con investigadores de química para automatizar un microscopio electroquímico de barrido (SECM), programando en LabVIEW con controles FPGA y adquisición de imágenes IMAQ, lo que redujo a la mitad el tiempo manual de los experimentos.'],
      ['universidad de michigan, departamento de ciencias de la computación', 'mentora de ciencias de la computación', 'Fui mentora de más de 20 estudiantes de ciencias de la computación, identificando lo que le faltaba a cada uno y adaptando explicaciones y estrategias de depuración para que resolvieran problemas por su cuenta.'],
    ],

    projectsTitle: 'proyectos',
    projects: [
      ['servidor de archivos en red multihilo', 'C++, TCP', 'Un servidor de archivos concurrente y resistente a fallos para muchos usuarios a la vez y directorios anidados, con bloqueos de lectura-escritura de grano fino, recorrido mano sobre mano y escrituras ordenadas en disco que mantienen los metadatos consistentes.'],
      ['gestor de memoria virtual', 'C++', 'Un sistema de memoria virtual con paginación bajo demanda, páginas respaldadas en swap y en archivos, fork() con copia en escritura y reemplazo de páginas por reloj, diseñado para minimizar la E/S de disco y las copias de páginas.'],
      ['biblioteca de hilos', 'C++', 'Una biblioteca de hilos apropiativa a nivel de kernel que funciona con varias CPU mediante interrupciones de temporizador, con cambio de contexto, mutex, variables de condición y planificación FIFO con suspensión y reanudación de CPU.'],
      ['almacén clave-valor fragmentado con Paxos', 'Go', 'Un almacén clave-valor fragmentado y tolerante a fallos, con grupos replicados con Paxos, un maestro de fragmentos para configuración y balanceo de carga, y transferencia atómica en dos fases que mantiene la linealizabilidad durante la reconfiguración.'],
      ['sitio web personal', 'React, JavaScript, CSS', 'Este sitio: React y Vite, arte binario hecho a partir de mis propios dibujos, ventanas arrastrables y accesibles, inglés/español y publicación automática con GitHub Actions.'],
    ],

    skillsTitle: 'habilidades',
    skills: [
      ['lenguajes', ['c++', 'java', 'python', 'javascript', 'swiftui', 'html', 'tailwind css', 'css', 'julia', 'r']],
      ['tecnologías / frameworks', ['react', 'next.js', 'node.js', 'pandas', 'scikit-learn', 'flask', 'docker', 'kubernetes', 'supabase', 'postgresql']],
      ['herramientas de desarrollo', ['github', 'vscode', 'xcode', 'vim', 'figma']],
    ],
    soon: 'Esta ventana todavía está en diseño.',

    askTitle: 'pregúntame lo que quieras',
    askIntro: '¡Hola! Soy un asistente de IA que conoce el trabajo de Amanda. Prueba: “¿Qué hizo en Oracle?”',
    askLabel: 'Tu pregunta',
    askEmpty: 'Escribe una pregunta primero.',
    askPlaceholder: 'Escribe una pregunta…',
    askSend: 'Enviar',
    askThinking: 'pensando…',
    askOpened: 'se abrió {x}',
    askSwitched: 'cambió a inglés',
    askSwitchedEs: 'cambió a español',
    askEmailLink: 'Abrir borrador de correo',
    askError: 'Algo salió mal. Inténtalo de nuevo en un momento.',
    askLimit: '¡Muchas preguntas! Inténtalo de nuevo en unos minutos.',
    askOffline: 'El asistente todavía no está conectado.',
    askNote: 'Las respuestas de la IA pueden equivocarse; confírmalo con Amanda.',
    closeAsk: 'Cerrar asistente',
  },
}
