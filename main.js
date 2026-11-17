/**
 * SILVYNTH // SOVEREIGN SYSTEMS PORTFOLIO ENGINE
 * Pure Vanilla JavaScript • Zero Runtime Dependencies • 120/165 FPS Zero Lag
 */

document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initThemeToggle();
  initPerspectiveSwitcher();
  initGhostCursorCue();
  initAccordionWorks();
  initExpandAll();
  initStickyDock();
  initFloatingPreview();
  initLightbox();
  initClipboardButtons();
  initKeyboardShortcuts();
});

/* --------------------------------------------------------------------------
   1. Live Santiago Telemetry Clock (UTC-3) with 12h / 24h Toggle
   -------------------------------------------------------------------------- */
function initClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  let is12h = localStorage.getItem('silvynth-clock-format') === '12';

  function update() {
    const now = new Date();
    const options = {
      timeZone: 'America/Santiago',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: is12h
    };
    try {
      const timeStr = new Intl.DateTimeFormat('es-CL', options).format(now);
      clockEl.textContent = `[ ${timeStr} SCL ]`;
    } catch {
      clockEl.textContent = `[ ${now.toTimeString().split(' ')[0]} ]`;
    }
  }

  clockEl.setAttribute('title', 'Clic para alternar formato horario (12h / 24h)');
  clockEl.addEventListener('click', () => {
    is12h = !is12h;
    localStorage.setItem('silvynth-clock-format', is12h ? '12' : '24');
    update();
    showToast(is12h ? 'FORMATO HORARIO: 12H (AM/PM)' : 'FORMATO HORARIO: 24H MILITAR');
  });

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   2. Theme Toggle (Obsidian Void / Paper High-Contrast)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('silvynth-theme');
  if (savedTheme === 'paper') {
    document.documentElement.classList.add('theme-paper');
    document.body.classList.add('theme-paper');
    toggleBtn.textContent = 'MODE: PAPER';
  } else {
    toggleBtn.textContent = 'MODE: VOID';
  }

  toggleBtn.addEventListener('click', () => {
    const isPaper = document.body.classList.toggle('theme-paper');
    document.documentElement.classList.toggle('theme-paper', isPaper);
    toggleBtn.textContent = isPaper ? 'MODE: PAPER' : 'MODE: VOID';
    localStorage.setItem('silvynth-theme', isPaper ? 'paper' : 'void');
    showToast(isPaper ? 'HIGH-CONTRAST PAPER ENGAGED' : 'OBSIDIAN VOID RESTORED');
  });
}

/* --------------------------------------------------------------------------
   3. Accordion Works (Anti-Box Expanders)
   -------------------------------------------------------------------------- */
function initAccordionWorks() {
  const workItems = document.querySelectorAll('.work-item');

  workItems.forEach((item) => {
    const row = item.querySelector('.work-row');
    if (!row) return;

    row.setAttribute('tabindex', '0');
    row.setAttribute('role', 'button');
    const isOpen = item.classList.contains('is-open');
    row.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    function toggle() {
      const currentlyOpen = item.classList.contains('is-open');

      if (currentlyOpen) {
        item.classList.remove('is-open');
        row.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-open');
        row.setAttribute('aria-expanded', 'true');
      }
    }

    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Expand / Collapse All (Recruiter Power-Scan Mode)
   -------------------------------------------------------------------------- */
function initExpandAll() {
  const toggleAllBtn = document.getElementById('expand-all-btn');
  if (!toggleAllBtn) return;

  let allOpen = false;

  toggleAllBtn.addEventListener('click', () => {
    const workItems = document.querySelectorAll('.work-item');
    allOpen = !allOpen;

    workItems.forEach(item => {
      const row = item.querySelector('.work-row');
      if (allOpen) {
        item.classList.add('is-open');
        if (row) row.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.remove('is-open');
        if (row) row.setAttribute('aria-expanded', 'false');
      }
    });

    toggleAllBtn.textContent = allOpen ? '[ CONTRAER TODOS ]' : '[ EXPANDIR TODOS ]';
    showToast(allOpen ? 'EXPANDED ALL ARCHITECTURAL LOGS' : 'COLLAPSED TO TABULAR VIEW');
  });
}

/* --------------------------------------------------------------------------
   5. Sticky Recruiter Dock (Appears on Scroll - Throttled)
   -------------------------------------------------------------------------- */
function initStickyDock() {
  const dock = document.getElementById('sticky-dock');
  if (!dock) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 320) {
          dock.classList.add('visible');
        } else {
          dock.classList.remove('visible');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   6. Tri-Perspective Engine (Técnico // Reclutador // Negocio)
   -------------------------------------------------------------------------- */
const LENS_DATA = {
  tech: {
    accentName: 'ESMERALDA',
    toast: 'LENTE: TÉCNICO // SISTEMAS LINUX & CONCURRENCIA',
    heroTag: '00 // PERFIL TÉCNICO',
    heroHeadline: 'Desarrollo herramientas de sistemas, software de alto rendimiento <span class="dim">y plataformas enfocadas en estabilidad y uso eficiente de recursos.</span>',
    heroBio: 'Ingeniero de software enfocado en <strong>sistemas Linux, llamadas al kernel (/proc, inotify), desarrollo concurrente en Rust y automatización modular en Python</strong>. Priorizo entornos nativos, cero recolección de basura cuando la latencia importa y control predecible del ciclo de vida del software en producción.',
    cells: [
      { label: '01 // ENFOQUE TÉCNICO', val: '<strong>Sistemas Linux & Concurrencia</strong> / Kernel & Backend en Rust' },
      { label: '02 // STACK NATIVO', val: 'Linux POSIX, <strong>Rust 1.99</strong>, Python, C-FFI, Btrfs, Docker' },
      { label: '03 // DISPONIBILIDAD', val: 'Inmediata • Remoto / Santiago de Chile (UTC-3)' }
    ],
    projects: {
      '01': {
        badge: '[ORQUESTADOR LINUX]',
        tech: 'Python 3.12 • Qt6 • Btrfs',
        metric: '<0.5% CPU // Kernel proc',
        rowTag: 'ORQUESTADOR & TELEMETRÍA // PROC',
        rowDesc: 'Sistema de telemetría y snapshots Btrfs con lectura directa de /proc y purga forense de credenciales.',
        desc: `
          <p><strong>Génesis:</strong> Abraxas fue el primer proyecto con interfaz gráfica que desarrollé en Python con PySide6/Qt6, diseñado para estructurar y validar una arquitectura modular desacoplada antes de avanzar hacia desarrollos en lenguajes compilados.</p>
          <p><strong>Arquitectura (29.355 líneas en 67 módulos):</strong> Sistema de monitoreo y gestión para estaciones de trabajo Linux estructurado en dos subsistemas: <em>Lumen</em> (GitOps visual de ramas y contenedores Docker aislados) y <em>Umbra</em> (telemetría Copy-on-Write sobre Btrfs, purga automática y snapshots atómicos previos a actualizaciones con rollback en &lt; 2s).</p>
          <p><strong>Seguridad de Procesos:</strong> Sanitización de comandos con permisos de superusuario, canal stdin protegido y zero-fill forense de credenciales en memoria.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/ABRAXAS" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
            <a href="#" class="action-link" data-copy="git clone https://github.com/Silvynth/ABRAXAS.git">Copiar Clone URI</a>
          </div>
        `
      },
      '02': {
        badge: '[SISTEMA & GRAFO 2D/3D]',
        tech: 'PySide6 • PTY Sudo • SQLite',
        metric: '60 FPS // Matrices afines',
        rowTag: 'ADMINISTRACIÓN & GRAFO // PTY',
        rowDesc: 'Emulación interactiva PTY y proyección espacial de grafos a 60 FPS estables.',
        desc: `
          <p><strong>Problema:</strong> La administración de entornos locales y la visualización de grandes grafos de información suelen generar fragmentación y pérdida de contexto en interfaces tradicionales.</p>
          <p><strong>Arquitectura:</strong> Aplicación de administración y monitoreo con visualización espacial. Incorpora emulación de terminal interactiva con pseudo-terminales (PTY) y escalamiento controlado de privilegios, motor gráfico 2D/3D con matrices afines a 60 FPS estables para navegación de conocimiento, diagnóstico de red mediante ARP/DNS e inspección de esquemas en PostgreSQL y SQLite.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Detalles Técnicos en GitHub ↗</a>
          </div>
        `
      },
      '03': {
        badge: '[INVESTIGACIÓN // PRECARGA DE RUTAS EN RUST]',
        tech: 'Rust 1.99 • Slint 1.18 • C99 NVML',
        metric: '<25 MB RAM // 165 FPS',
        rowTag: 'RUST 1.99 // ARQUITECTURA DE ARCHIVOS',
        rowDesc: 'Investigación sobre precarga instantánea de rutas en repositorios gigantes con Rust y Slint.',
        desc: `
          <p><strong>Propósito de Investigación:</strong> Kurostris nació como un proyecto de investigación técnica sobre indexación, orden y gestión de árboles masivos de archivos, diseñado para resolver el desafío de precargar rutas de forma instantánea en proyectos gigantes o corporativos sin latencia de I/O.</p>
          <p><strong>Arquitectura de Alto Rendimiento:</strong> Aplicación nativa en Rust compilado con interfaz declarativa en Slint y renderizado OpenGL ES para Wayland. Emplea un sistema de proyección ortogonal en 45° que organiza jerarquías de gran volumen sin congestión de pantalla.</p>
          <p><strong>Eficiencia Extrema:</strong> Filtrado inteligente de artefactos de compilación pesados, logrando una tasa de refresco fluida de 165 FPS. Integración C con NVML para telemetría directa de GPU a microsegundos y consumo estricto menor a 25 MB de RAM en ejecución continua sin recolector de basura.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Ver Código en GitHub ↗</a>
          </div>
        `
      },
      '04': {
        badge: '[VISUALIZADOR 3D // C99 & OPENGL]',
        tech: 'C99 • OpenGL • Xlib • inotify',
        metric: '60 FPS // Topología Baricéntrica',
        rowTag: 'C99 NATIVO // GRÁFICOS 3D',
        rowDesc: 'Exploración en C99 puro y OpenGL con cálculo baricéntrico de nodos y reactividad inotify.',
        desc: `
          <p><strong>Naturaleza del Proyecto:</strong> Proyecto experimental desarrollado como hobby e investigación práctica sobre el rendimiento de lenguajes nativos compilados (C99 puro) y renderizado gráfico directo con OpenGL sin frameworks de interfaz pesados. No pretende resolver una necesidad comercial, sino explorar la computación gráfica directa y el control total de recursos a bajo nivel.</p>
          <p><strong>Cálculo Matemático & Topología:</strong> Aplica fórmulas matemáticas de mecánica orbital y coordenadas baricéntricas para organizar y proyectar las notas de una base de conocimiento (Obsidian) en 13 sistemas tridimensionales en rotación. Incluye cálculo de trayectorias parabólicas balísticas, propagación de ondas senoidales y detección reactiva de cambios en el sistema de archivos con llamadas a inotify del kernel Linux, garantizando 60 FPS estables con 0% de uso de CPU en reposo.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/CosmosHUD" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
          </div>
        `
      },
      '05': {
        badge: '[ERP / LMS // POSTGRESQL RLS]',
        tech: 'Flutter Web • PostgreSQL • Supabase',
        metric: 'Multi-Tenant // RLS Hardened',
        rowTag: 'ENTERPRISE SAAS // POSTGRESQL RLS',
        rowDesc: 'Plataforma multi-tenant con Row Level Security y Edge Functions en TypeScript.',
        desc: `
          <p><strong>El Problema:</strong> Las plataformas de gestión institucional suelen carecer de un aislamiento estricto de privilegios entre estamentos directivos, docentes y usuarios finales.</p>
          <p><strong>La Arquitectura:</strong> Plataforma integral de gestión escolar y aula virtual respaldada por PostgreSQL relacional. Implementa aislamiento multicapa mediante Row Level Security (RLS) estricto, garantizando que cada consulta esté filtrada criptográficamente a nivel de motor de base de datos.</p>
          <p><strong>Módulos en Producción:</strong> Libro de clases digital, registro de asistencia por bloques, módulo de remuneraciones con Edge Functions en Deno/TypeScript y pipeline automatizado con GitHub Actions.</p>
          <div class="drawer-actions">
            <span class="mono-tag" style="align-self: center;">PROYECTO EMPRESARIAL AUDITADO EN PRODUCCIÓN</span>
          </div>
        `
      }
    }
  },

  recruiter: {
    accentName: 'CELESTE',
    toast: 'LENTE: RECLUTADOR // COMPETENCIAS & RESILIENCIA',
    heroTag: '00 // PERFIL EJECUTIVO',
    heroHeadline: 'Ingeniero de Software: Sistemas Linux, Infraestructura DevOps <span class="dim">y desarrollo backend enfocado en calidad y estabilidad.</span>',
    heroBio: 'Profesional de software con formación sólida en el ciclo completo de desarrollo, despliegue continuo (CI/CD), contenedores Docker y desarrollo backend con <strong>Rust y Python</strong>. Historial comprobado de entrega de sistemas modulares, pruebas de resiliencia y documentación técnica exhaustiva para entornos de trabajo multidisciplinarios.',
    cells: [
      { label: '01 // ROL OBJETIVO', val: '<strong>Software Engineer / DevOps</strong> & Backend Developer' },
      { label: '02 // COMPETENCIAS CLAVE', val: 'Linux, <strong>Rust</strong>, Python, Docker, CI/CD, PostgreSQL' },
      { label: '03 // DISPONIBILIDAD', val: 'Inmediata • Modalidad Remota o Híbrida (Santiago)' }
    ],
    projects: {
      '01': {
        badge: '[PANEL DE CONTROL & DEVOPS]',
        tech: 'Python 3.12 • Docker • GitOps',
        metric: 'Arquitectura Modular (29K LOC)',
        rowTag: 'PANEL DE CONTROL // DEVOPS',
        rowDesc: 'Gestión unificada de ramas Git, contenedores Docker y respaldos automatizados de sistema.',
        desc: `
          <p><strong>Visión del Proyecto:</strong> Panel de control y orquestación para estaciones de ingeniería en Linux. Proporciona una suite unificada para administrar ramas de Git, gestionar contenedores Docker de desarrollo y asegurar la continuidad operativa del sistema.</p>
          <p><strong>Hitos de Ingeniería (29.355 líneas en 67 módulos):</strong> Diseñado bajo principios de modularidad desacoplada, logging estructurado y tolerancia a fallos. Incluye automatización de respaldos del sistema operativo previos a actualizaciones críticas para prevenir interrupciones en el trabajo.</p>
          <p><strong>Buenas Prácticas:</strong> Gestión segura de credenciales temporales en memoria, validación estricta de entradas y flujos reproducibles para equipos de desarrollo.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/ABRAXAS" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
            <a href="#" class="action-link" data-copy="git clone https://github.com/Silvynth/ABRAXAS.git">Copiar Clone URI</a>
          </div>
        `
      },
      '02': {
        badge: '[TERMINAL & DIAGNÓSTICO]',
        tech: 'Python • PostgreSQL • Redes',
        metric: 'Rendimiento Fluido 60 FPS',
        rowTag: 'HERRAMIENTA DE DIAGNÓSTICO // RED',
        rowDesc: 'Plataforma para pruebas de red, consultas a bases de datos relacionales y emulación de terminal.',
        desc: `
          <p><strong>Visión del Proyecto:</strong> Herramienta para ingenieros que centraliza el diagnóstico de conectividad, consulta de bases de datos relacionales y ejecución de scripts administrativos.</p>
          <p><strong>Competencias Evidenciadas:</strong> Manejo de procesos concurrentes, integración de terminal segura con control de privilegios, consultas optimizadas a PostgreSQL y visualización gráfica interactiva para análisis de dependencias de sistemas.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Detalles Técnicos en GitHub ↗</a>
          </div>
        `
      },
      '03': {
        badge: '[INVESTIGACIÓN & ARQUITECTURA RUST]',
        tech: 'Rust • Slint UI • OpenGL ES',
        metric: 'Precarga de Rutas // <25MB',
        rowTag: 'RUST 1.99 // PRECARGA MASIVA',
        rowDesc: 'Investigación sobre precarga y navegación de rutas aleatorias en proyectos gigantes con Rust y Slint.',
        desc: `
          <p><strong>Propósito de Investigación:</strong> Kurostris nació como un proyecto de investigación aplicada sobre el ordenamiento y gestión eficiente de múltiples archivos a gran escala, con la meta de precargar rutas arbitrarias de forma instantánea en proyectos corporativos o repositorios gigantescos sin saturar la memoria.</p>
          <p><strong>Competencias Evidenciadas:</strong> Dominio de Rust moderno y su sistema de tipos estricto, gestión de concurrencia segura, desarrollo de interfaces declarativas con Slint, aceleración OpenGL ES y cero penalización de recolección de basura.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Ver Código en GitHub ↗</a>
          </div>
        `
      },
      '04': {
        badge: '[GRÁFICOS EN C99 & MATEMÁTICAS]',
        tech: 'C99 • OpenGL • Linux POSIX',
        metric: 'C99 Puro & Cero Frameworks',
        rowTag: 'INGENIERÍA NATIVA C99',
        rowDesc: 'Software experimental de gráficos en C99 y OpenGL demostrando dominio de matemáticas y bajo nivel.',
        desc: `
          <p><strong>Visión del Proyecto:</strong> Proyecto personal de exploración técnica para estudiar el comportamiento de lenguajes nativos y llamadas directas al sistema operativo. Desarrollado en C99 puro y OpenGL sin depender de bibliotecas de interfaz pesadas.</p>
          <p><strong>Competencias Evidenciadas:</strong> Programación gráfica contra Xlib y OpenGL, implementación de modelos matemáticos para el posicionamiento y cálculo de nodos espaciales en 3D, y sincronización reactiva con llamadas al kernel Linux (inotify).</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/CosmosHUD" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
          </div>
        `
      },
      '05': {
        badge: '[ENTERPRISE SAAS & FULL-STACK]',
        tech: 'Flutter Web • PostgreSQL • Supabase',
        metric: 'Auditado en Producción',
        rowTag: 'SAAS INSTITUCIONAL // CLOUD',
        rowDesc: 'Sistema empresarial integral desplegado en producción con seguridad RLS y CI/CD automatizado.',
        desc: `
          <p><strong>Visión del Proyecto:</strong> Solución empresarial completa para instituciones educativas, que reemplaza sistemas analógicos por una plataforma web segura y centralizada para cientos de usuarios activos.</p>
          <p><strong>Competencias Evidenciadas:</strong> Arquitectura full-stack robusta, modelado de bases de datos relacionales en PostgreSQL con políticas de seguridad avanzadas (RLS), desarrollo de micro-servicios serverless en TypeScript y canal de despliegue continuo (CI/CD) con GitHub Actions.</p>
          <div class="drawer-actions">
            <span class="mono-tag" style="align-self: center;">PROYECTO EMPRESARIAL AUDITADO EN PRODUCCIÓN</span>
          </div>
        `
      }
    }
  },

  business: {
    accentName: 'NARANJA',
    toast: 'LENTE: NEGOCIO // REDUCCIÓN DE COSTOS & CONTINUIDAD',
    heroTag: '00 // IMPACTO DE NEGOCIO',
    heroHeadline: 'Optimizo infraestructura de software para reducir costos de servidores <span class="dim">y prevenir caídas operativas.</span>',
    heroBio: 'Especialista en desarrollo y estabilidad tecnológica orientado a resultados financieros: <strong>reducción del gasto en infraestructura en la nube, garantía de operatividad continua (uptime) y automatización de procesos críticos</strong> para eliminar cuellos de botella operativos en organizaciones y empresas.',
    cells: [
      { label: '01 // RETORNO DE INVERSIÓN', val: '<strong>Reducción de Costos de Cómputo</strong> y prevención de downtime' },
      { label: '02 // ENFOQUE DE ENTREGA', val: 'Sistemas estables, automatización operativa y alta seguridad' },
      { label: '03 // CONTRATACIÓN', val: 'Disponible para incorporación a proyectos de alto impacto' }
    ],
    projects: {
      '01': {
        badge: '[CONTINUIDAD DE OPERACIONES]',
        tech: 'Automatización • Resiliencia • Btrfs',
        metric: 'Rollback en < 2 segundos',
        rowTag: 'GESTIÓN DE RIESGO // CONTINGENCIA',
        rowDesc: 'Protección contra fallas de sistema y recuperación de puestos de trabajo en menos de 2 segundos.',
        desc: `
          <p><strong>Impacto de Negocio:</strong> Una falla de sistema durante una actualización puede paralizar un puesto de trabajo durante horas. Esta solución elimina ese riesgo por completo.</p>
          <p><strong>Valor Aportado:</strong> Genera copias instantáneas del estado del sistema antes de cada cambio y permite revertir cualquier error en menos de 2 segundos, garantizando cero tiempo perdido por problemas de software o configuración.</p>
          <p><strong>Seguridad y Confidencialidad:</strong> Protege las credenciales corporativas mediante borrado forense de memoria, previniendo fugas accidentales de información confidencial.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/ABRAXAS" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
            <a href="#" class="action-link" data-copy="git clone https://github.com/Silvynth/ABRAXAS.git">Copiar Clone URI</a>
          </div>
        `
      },
      '02': {
        badge: '[DIAGNÓSTICO CENTRALIZADO]',
        tech: 'Monitoreo • Redes • Bases de Datos',
        metric: 'Visión 360° Operacional',
        rowTag: 'MONITOREO DE INFRAESTRUCTURA',
        rowDesc: 'Tablero unificado que agiliza la resolución de problemas técnicos y reduce tiempos de soporte.',
        desc: `
          <p><strong>Impacto de Negocio:</strong> Reducción significativa del tiempo de resolución de incidencias en infraestructuras locales y de red.</p>
          <p><strong>Valor Aportado:</strong> Unifica la supervisión de bases de datos, conectividad y ejecución de tareas administrativas en una sola pantalla, permitiendo al personal resolver incidentes técnicos sin depender de múltiples licencias ni herramientas fragmentadas.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Detalles Técnicos en GitHub ↗</a>
          </div>
        `
      },
      '03': {
        badge: '[PRODUCTIVIDAD EN PROYECTOS GIGANTES]',
        tech: 'Binario Nativo • Rust • Cero GC',
        metric: 'Precarga Instantánea // -90% RAM',
        rowTag: 'ESCALABILIDAD EN CÓDIGO MASIVO',
        rowDesc: 'Eliminación del lag y ahorro de memoria al explorar repositorios masivos en entornos corporativos.',
        desc: `
          <p><strong>Impacto de Negocio:</strong> En proyectos corporativos de gran escala, las herramientas de desarrollo convencionales tardan segundos en indexar directorios y consumen gigabytes de memoria, degradando la productividad de los equipos.</p>
          <p><strong>Valor Aportado:</strong> Kurostris resuelve este cuello de botella permitiendo precargar y navegar miles de rutas de archivos de manera instantánea y aleatoria. Al estar desarrollado en Rust nativo, consume menos de 25 MB de memoria RAM (una reducción de más del 90%), evitando bloqueos y aumentando la velocidad de navegación del desarrollador.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth" target="_blank" rel="noopener" class="action-link">Ver Código en GitHub ↗</a>
          </div>
        `
      },
      '04': {
        badge: '[EXPLORACIÓN DE BAJO NIVEL]',
        tech: 'C99 Nativo • OpenGL • Cero Sobrecarga',
        metric: '0% CPU en Reposo',
        rowTag: 'ESTUDIO DE RENDIMIENTO NATIVO',
        rowDesc: 'Proyecto experimental para medir el comportamiento extremo de recursos y algoritmos espaciales.',
        desc: `
          <p><strong>Propósito:</strong> Ejercicio de investigación técnica y hobby personal enfocado en comprender el comportamiento y límites de rendimiento del software nativo cuando se prescinde de capas intermedias y navegadores embebidos.</p>
          <p><strong>Valor Técnico:</strong> Ilustra el dominio de algoritmos matemáticos complejos y renderizado gráfico fluido sin fugas de memoria ni consumo fantasma de CPU en segundo plano.</p>
          <div class="drawer-actions">
            <a href="https://github.com/Silvynth/CosmosHUD" target="_blank" rel="noopener" class="action-link">Repositorio GitHub ↗</a>
          </div>
        `
      },
      '05': {
        badge: '[DIGITALIZACIÓN INSTITUCIONAL]',
        tech: 'Gestión Integral • Supabase • Cloud',
        metric: '100% Procesos Digitales',
        rowTag: 'SISTEMA DE GESTIÓN INSTITUCIONAL',
        rowDesc: 'Plataforma que digitaliza la gestión escolar y de recursos humanos, reduciendo costos administrativos.',
        desc: `
          <p><strong>Impacto de Negocio:</strong> Transición completa de registros físicos en papel y planillas desorganizadas a una plataforma digital auditada y en cumplimiento de normativas.</p>
          <p><strong>Valor Aportado:</strong> Ahorro de cientos de horas de trabajo administrativo mediante el registro en línea de asistencia, notas y nóminas de sueldo. Seguridad reforzada a nivel bancario para salvaguardar datos confidenciales de alumnos y empleados.</p>
          <div class="drawer-actions">
            <span class="mono-tag" style="align-self: center;">PROYECTO EMPRESARIAL AUDITADO EN PRODUCCIÓN</span>
          </div>
        `
      }
    }
  }
};

function initPerspectiveSwitcher() {
  const tabs = document.querySelectorAll('.lens-tab');
  if (!tabs.length) return;

  const savedPerspective = localStorage.getItem('silvynth-perspective') || 'recruiter';

  function applyPerspective(lens, notify = false) {
    const data = LENS_DATA[lens];
    if (!data) return;

    document.body.dataset.perspective = lens;

    tabs.forEach(tab => {
      const isActive = tab.dataset.perspective === lens;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Elements to smoothly animate
    const animTargets = [
      document.getElementById('hero-headline'),
      document.getElementById('hero-bio'),
      document.querySelector('.recruiter-strip')
    ].filter(Boolean);

    animTargets.forEach(el => el.classList.add('lens-swapping'));

    setTimeout(() => {
      // Update Hero elements
      const heroHeadline = document.getElementById('hero-headline');
      const heroTag = document.getElementById('hero-tag');
      const heroBio = document.getElementById('hero-bio');

      if (heroHeadline) heroHeadline.innerHTML = data.heroHeadline;
      if (heroTag) heroTag.textContent = data.heroTag;
      if (heroBio) heroBio.innerHTML = data.heroBio;

      // Update Recruiter Strip Cells
      data.cells.forEach((cell, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const labelEl = document.getElementById(`rec-cell-${num}-label`);
        const valEl = document.getElementById(`rec-cell-${num}-val`);
        if (labelEl) labelEl.textContent = cell.label;
        if (valEl) valEl.innerHTML = cell.val;
      });

      // Update Projects 01-05
      Object.entries(data.projects).forEach(([num, pData]) => {
        const badgeEl = document.getElementById(`work-${num}-badge`);
        const techEl = document.getElementById(`work-${num}-tech`);
        const metricEl = document.getElementById(`work-${num}-metric`);
        const descEl = document.getElementById(`work-${num}-desc`);

        if (badgeEl) badgeEl.textContent = pData.badge;
        if (techEl) techEl.textContent = pData.tech;
        if (metricEl) metricEl.innerHTML = pData.metric;
        if (descEl) descEl.innerHTML = pData.desc;

        // Update Work Row dataset for floating preview
        const workItem = badgeEl ? badgeEl.closest('.work-item') : null;
        if (workItem) {
          const row = workItem.querySelector('.work-row');
          if (row) {
            row.setAttribute('data-tag', pData.rowTag);
            row.setAttribute('data-desc', pData.rowDesc);
          }
        }
      });

      // Re-bind copy buttons inside injected descriptions
      initClipboardButtons();

      animTargets.forEach(el => {
        el.classList.remove('lens-swapping');
        el.classList.add('lens-swapped');
        setTimeout(() => el.classList.remove('lens-swapped'), 250);
      });
    }, 120);

    localStorage.setItem('silvynth-perspective', lens);

    if (notify) {
      showToast(data.toast);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const lens = tab.dataset.perspective;
      // Trigger tactile click animation
      tab.classList.remove('just-clicked');
      void tab.offsetWidth; // Force reflow for animation restart
      tab.classList.add('just-clicked');
      setTimeout(() => tab.classList.remove('just-clicked'), 450);

      applyPerspective(lens, true);
    });
  });

  // Initial application
  applyPerspective(savedPerspective, false);
}

/* --------------------------------------------------------------------------
   6.1 Ghost Cursor Demo Cue (Onboarding micro-interaction)
   -------------------------------------------------------------------------- */
function initGhostCursorCue() {
  const ghost = document.getElementById('ghost-cursor');
  const bar = document.querySelector('.hero-lens-bar');
  const techTab = document.querySelector('.lens-tab[data-perspective="tech"]');
  if (!ghost || !bar || !techTab) return;

  // Don't show if already seen in this session or if window width is too small
  if (sessionStorage.getItem('silvynth-lens-hint-seen')) {
    ghost.style.display = 'none';
    return;
  }
  if (window.innerWidth < 640) {
    ghost.style.display = 'none';
    return;
  }

  let hasAborted = false;
  const timers = [];

  function abort(immediate = false) {
    if (hasAborted) return;
    hasAborted = true;
    timers.forEach(t => clearTimeout(t));
    sessionStorage.setItem('silvynth-lens-hint-seen', 'true');

    if (immediate) {
      ghost.style.display = 'none';
    } else {
      ghost.style.opacity = '0';
      setTimeout(() => {
        if (ghost.parentNode) ghost.style.display = 'none';
      }, 350);
    }

    if (techTab) techTab.classList.remove('simulated-click');
    removeListeners();
  }

  function removeListeners() {
    window.removeEventListener('mousemove', onUserInteract);
    window.removeEventListener('scroll', onUserInteract);
    window.removeEventListener('touchstart', onUserInteract);
    window.removeEventListener('keydown', onUserInteract);
  }

  function onUserInteract() {
    abort(false);
  }

  window.addEventListener('mousemove', onUserInteract, { passive: true, once: true });
  window.addEventListener('scroll', onUserInteract, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInteract, { passive: true, once: true });
  window.addEventListener('keydown', onUserInteract, { passive: true, once: true });

  // Schedule the kinetic sequence if user stays idle for 1.3s
  timers.push(setTimeout(() => {
    if (hasAborted) return;

    const barRect = bar.getBoundingClientRect();
    const tabRect = techTab.getBoundingClientRect();

    // Calculate relative coordinates inside the bar
    const targetX = (tabRect.left - barRect.left) + (tabRect.width * 0.42);
    const targetY = (tabRect.top - barRect.top) + (tabRect.height * 0.38);

    // Initial position: 90px to the bottom-right
    const startX = targetX + 90;
    const startY = targetY + 65;

    ghost.style.transition = 'none';
    ghost.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
    ghost.style.opacity = '0';

    // Fade in
    timers.push(setTimeout(() => {
      if (hasAborted) return;
      ghost.style.transition = 'opacity 0.35s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)';
      ghost.style.opacity = '1';

      // Glide to target tab
      timers.push(setTimeout(() => {
        if (hasAborted) return;
        ghost.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

        // Simulate click on arrival
        timers.push(setTimeout(() => {
          if (hasAborted) return;
          ghost.classList.add('clicking');
          ghost.classList.add('show-badge');
          techTab.classList.add('simulated-click');

          // Release simulated click
          timers.push(setTimeout(() => {
            if (hasAborted) return;
            ghost.classList.remove('clicking');

            // Fade out smoothly after user has seen it
            timers.push(setTimeout(() => {
              abort(false);
            }, 1000));
          }, 350));
        }, 920));
      }, 50));
    }, 60));
  }, 1300));
}

/* --------------------------------------------------------------------------
   7. Floating Ambient Kinetic Preview (GPU translate3d & Zero-CPU Idle)
   -------------------------------------------------------------------------- */
function initFloatingPreview() {
  const preview = document.getElementById('floating-preview');
  if (!preview) return;

  const tagEl = preview.querySelector('.preview-tag');
  const nameEl = preview.querySelector('.preview-name');
  const descEl = preview.querySelector('.preview-detail');

  let mouseX = -9999;
  let mouseY = -9999;
  let isHovering = false;
  let rafId = null;

  const rows = document.querySelectorAll('.work-row');

  function renderPosition() {
    if (!isHovering) return;
    preview.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    rafId = requestAnimationFrame(renderPosition);
  }

  rows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      const parent = row.closest('.work-item');
      if (parent && parent.classList.contains('is-open')) {
        preview.classList.remove('active');
        return;
      }

      const tag = row.getAttribute('data-tag') || 'SYSTEM ARCHITECTURE';
      const name = row.getAttribute('data-name') || '';
      const desc = row.getAttribute('data-desc') || '';

      if (tagEl) tagEl.textContent = tag;
      if (nameEl) nameEl.textContent = name;
      if (descEl) descEl.textContent = desc;

      isHovering = true;
      preview.classList.add('active');
      if (!rafId) rafId = requestAnimationFrame(renderPosition);
    });

    row.addEventListener('mouseleave', () => {
      isHovering = false;
      preview.classList.remove('active');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  });

  window.addEventListener('mousemove', (e) => {
    if (!isHovering) return;
    let targetX = e.clientX + 24;
    let targetY = e.clientY + 20;

    const maxX = window.innerWidth - 300;
    if (targetX > maxX) targetX = e.clientX - 300;
    if (targetY > window.innerHeight - 120) targetY = e.clientY - 100;

    mouseX = targetX;
    mouseY = targetY;
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   8. Direct Copy to Clipboard with Visual Toast
   -------------------------------------------------------------------------- */
function initClipboardButtons() {
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach(btn => {
    if (btn._boundCopy) return;
    btn._boundCopy = true;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`COPIED TO BUFFER // ${textToCopy}`);
      }).catch(() => {
        showToast(`FAILED TO WRITE TO CLIPBOARD`);
      });
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast-notice');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* --------------------------------------------------------------------------
   9. Ergonomic Keyboard Shortcuts
   -------------------------------------------------------------------------- */
function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (e.key === 't' || e.key === 'T') {
      const toggleBtn = document.getElementById('theme-toggle');
      if (toggleBtn) toggleBtn.click();
    } else if (e.key === 'p' || e.key === 'P') {
      // Cycle through perspectives: recruiter -> tech -> business -> recruiter
      const modes = ['recruiter', 'tech', 'business'];
      const current = document.body.dataset.perspective || 'recruiter';
      const nextIdx = (modes.indexOf(current) + 1) % modes.length;
      const targetTab = document.querySelector(`.lens-tab[data-perspective="${modes[nextIdx]}"]`);
      if (targetTab) targetTab.click();
    } else if (e.key === 'Escape') {
      const lightbox = document.getElementById('image-lightbox');
      if (lightbox && lightbox.classList.contains('active')) return;

      const openItems = document.querySelectorAll('.work-item.is-open');
      openItems.forEach(item => {
        item.classList.remove('is-open');
        const row = item.querySelector('.work-row');
        if (row) row.setAttribute('aria-expanded', 'false');
      });
      showToast('COLLAPSED ALL PROJECTS');
    } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const workItems = document.querySelectorAll('.work-item');
      if (workItems[idx]) {
        const row = workItems[idx].querySelector('.work-row');
        if (row) {
          row.click();
          row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  });
}

/* --------------------------------------------------------------------------
   10. Zero-Lag High-Resolution Lightbox Viewer (165 FPS Compositor)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('image-lightbox');
  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close');
  const backdrop = document.getElementById('lightbox-backdrop');

  // Preloaded image URL cache
  const preloadedUrls = new Set();

  function preloadImage(src) {
    if (!src || preloadedUrls.has(src)) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    preloadedUrls.add(src);
  }

  // Predictive Preloading: preload full high-res on hover / focus / touchstart
  document.addEventListener('pointerover', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (thumb) {
      const fullSrc = thumb.getAttribute('data-full');
      if (fullSrc) preloadImage(fullSrc);
    }
  }, { passive: true });

  document.addEventListener('focusin', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (thumb) {
      const fullSrc = thumb.getAttribute('data-full');
      if (fullSrc) preloadImage(fullSrc);
    }
  }, { passive: true });

  // Background Preloading: when an accordion drawer opens, preload its gallery images
  document.querySelectorAll('.work-item').forEach(item => {
    const row = item.querySelector('.work-row');
    if (!row) return;
    row.addEventListener('click', () => {
      setTimeout(() => {
        if (item.classList.contains('is-open')) {
          const thumbs = item.querySelectorAll('.gallery-thumb');
          thumbs.forEach(t => {
            const full = t.getAttribute('data-full');
            if (full) preloadImage(full);
          });
        }
      }, 120);
    }, { passive: true });
  });

  function openLightbox(src, altText = '') {
    if (!src) return;

    if (lightboxTitle) {
      const fileName = src.split('/').pop().replace(/\.[^.]+$/, '');
      lightboxTitle.textContent = altText ? `EVIDENCIA // ${altText.toUpperCase()}` : `EVIDENCIA // ${fileName.toUpperCase()}`;
    }

    lightboxImg.decoding = 'async';
    lightboxImg.alt = altText;

    if (lightboxImg.src !== src && !lightboxImg.src.endsWith(src)) {
      lightboxImg.classList.add('is-loading');
      lightboxImg.onload = () => lightboxImg.classList.remove('is-loading');
      lightboxImg.onerror = () => lightboxImg.classList.remove('is-loading');
      lightboxImg.src = src;
      if (lightboxImg.complete) {
        lightboxImg.classList.remove('is-loading');
      }
    } else {
      lightboxImg.classList.remove('is-loading');
    }

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (thumb) {
      e.preventDefault();
      e.stopPropagation();
      const fullSrc = thumb.getAttribute('data-full');
      const img = thumb.querySelector('img');
      const altText = img ? img.alt : '';
      if (fullSrc) openLightbox(fullSrc, altText);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      e.stopPropagation();
      closeLightbox();
    }
  });
}
