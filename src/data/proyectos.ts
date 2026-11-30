export type Estado = 'linea' | 'desarrollo';

export interface Proyecto {
  nombre: string;
  descripcion: string;
  stack: string[];
  url?: string;
  /** Enlace de descarga (APK / releases) para proyectos sin web pública. */
  descarga?: string;
  estado: Estado;
  /** true = hecho para un cliente; false/omitido = producto propio. */
  cliente?: boolean;
  /**
   * true = solo se lista en el CV (/cv y cv.pdf), nunca en el catálogo de la home.
   * Se usa para demos y productos con datos ficticios que no van al portafolio público.
   */
  soloCv?: boolean;
}

// Estado verificado por HTTP y por git el 29-nov-2026 (200 = en vivo).
export const proyectos: Proyecto[] = [
  {
    nombre: 'YoSoy222',
    descripcion:
      'Catálogo PWA de velas artesanales (51 productos) para cliente: analítica propia en Supabase + GA4, service worker con versionado de caché validado en CI y headers de seguridad completos en Cloudflare.',
    stack: ['PWA', 'JavaScript', 'Supabase', 'GA4', 'Cloudflare'],
    url: 'https://yosoy222.com',
    estado: 'linea',
    cliente: true,
  },
  {
    nombre: 'Interliga — Futbol Camiseta Pasión',
    descripcion:
      'Plataforma de pronósticos deportivos para cliente: registro, ranking en vivo, validación anti-trampa y cron de resultados. Base Postgres con RLS por usuario.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'GitHub Pages'],
    url: 'https://futbolcamisetapasion.com',
    estado: 'linea',
    cliente: true,
  },
  {
    nombre: 'Adima Design LLC',
    descripcion:
      'Sitio corporativo del estudio de diseño en Hollywood, FL. Cliente en EE. UU.: diseño, desarrollo Astro y despliegue llave en mano en VPS con SSL propio detrás de Cloudflare.',
    stack: ['Astro', 'Diseño UI', 'Caddy', 'Cloudflare'],
    url: 'https://adimadesign.com',
    estado: 'linea',
    cliente: true,
  },
  {
    nombre: 'QR Dinámico',
    descripcion:
      'Producto propio en producción: plataforma de QR dinámicos para negocios. El destino de cada código se edita sin reimprimir, con métricas de escaneo por campaña y cuentas de equipo. Se vende por planes de suscripción.',
    stack: ['FastAPI', 'PostgreSQL', 'Docker', 'Caddy', 'VPS'],
    url: 'https://qrcoder.win',
    estado: 'linea',
  },
  {
    nombre: 'RenderLab',
    descripcion:
      'Producto propio en producción: plataforma por membresía de renders de IA y recorridos 360° para proyectos de construcción. Sube un plano en PDF o DXF, genera renders y arma recorridos virtuales con hotspots que se comparten al cliente por enlace.',
    stack: ['Next.js', 'TypeScript', 'IA de imágenes', 'Docker', 'nginx + túnel'],
    url: 'https://renderlab.serverjr.uk',
    estado: 'linea',
  },
  {
    nombre: 'Administración de condominios (demo abierta)',
    descripcion:
      'Sistema completo de administración de edificios, corriendo en vivo con un edificio de prueba: cobranza con recibos y morosidad, estado de cuenta por apartamento, comunicados, reservas de áreas comunes e incidencias con seguimiento. Cada condominio va en su propio VPS, con base aislada y permisos por rol (junta, vecino, administración).',
    stack: ['Next.js', 'PostgreSQL', 'Rol de BD aislado', 'Docker', 'Caddy'],
    url: 'https://condominios-demo.serverjr.uk',
    estado: 'linea',
    soloCv: true,
  },
  {
    nombre: 'Tasa del Día',
    descripcion:
      'App Android de tasa BCV y paralelo con conversor, histórico y actualización automática desde GitHub Releases (v1.6.11). Desarrollo guiado por tests, incluida la validación de cuentas bancarias.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Jest'],
    descarga: 'https://github.com/juancito8812/tasa-del-dia-app-/releases/latest',
    estado: 'desarrollo',
  },
  {
    nombre: 'PsicoTarot — Arcanos',
    descripcion:
      'App Flutter (v2.8.1) con los 78 arcanos, tiradas guiadas, numerología y lectura offline. Publicada como APK firmado.',
    stack: ['Flutter', 'Dart', 'Android'],
    estado: 'desarrollo',
  },
  {
    nombre: 'SismoVE',
    descripcion:
      'App Flutter (v1.0.28) de alertas sísmicas offline-first sobre datos USGS, pensada para conexiones intermitentes.',
    stack: ['Flutter', 'Dart', 'USGS API'],
    estado: 'desarrollo',
  },
];
