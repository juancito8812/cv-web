/**
 * Demo pública del software de administración de condominios.
 *
 * Regla: solo se publican las cuentas de la junta y de un vecino. La cuenta de
 * administrador nunca se expone en la web (tiene permisos sobre todo el edificio).
 * El edificio y sus datos son ficticios: no corresponden a ningún cliente real.
 */
export const demoCondominios = {
  nombre: 'Residencial Los Samanes',
  url: 'https://condominios-demo.serverjr.uk',
  descripcion:
    'Un edificio completo funcionando de verdad: cobranza con recibos y morosidad, estado de cuenta por apartamento, comunicados, reservas de áreas comunes e incidencias con seguimiento. Los datos son de prueba, puedes tocar todo sin miedo.',
  stack: ['Next.js 15', 'PostgreSQL + RLS', 'Docker', 'Caddy'],
  cuentas: [
    {
      rol: 'Junta de condominio',
      detalle: 'Ve todo el edificio: cobranza, gastos, comunicados y reportes.',
      email: 'directivo@lossamanes.com.ve',
      clave: 'Samanes2026!',
    },
    {
      rol: 'Vecino · apto 5-2',
      detalle: 'Lo que ve un residente: su estado de cuenta, reservas e incidencias.',
      email: 'inquilino-5-2@lossamanes.com.ve',
      clave: 'Samanes2026!',
    },
  ],
} as const;

/**
 * Demo pública del ERP/POS (Island Distribution Co. Ltd, Seychelles).
 *
 * Regla: solo se publican cuentas de vista limitada (cajero con caja fija y
 * encargado de tienda). Las cuentas `admin` y `almacen` central nunca se
 * exponen en la web (panel, inventario, compras, catálogo completo).
 * El distribuidor y sus datos son ficticios: no corresponden a ningún cliente real.
 */
export const demoErp = {
  nombre: 'Island Distribution Co. Ltd',
  url: 'https://erp.serverjr.uk',
  descripcion:
    'Un ERP/POS de distribuidora completo, en vivo con sus datos de prueba: cajas con cobro en efectivo y tarjeta (pago mixto, propina y ticket térmico de 80 mm), cierre de caja por día, reposición tienda → almacén central con escáner de códigos de barras y venta por peso. Tres tiendas en islas distintas y el almacén principal aparte. Puedes tocar todo sin miedo.',
  stack: ['Next.js + TypeScript', 'PostgreSQL', 'Docker', 'Cloudflare Tunnel'],
  cuentas: [
    {
      rol: 'Cajera · Caja 1 · Victoria',
      detalle: 'La pantalla del POS: escanear, cobrar con efectivo o tarjeta e imprimir el ticket.',
      usuario: 'cajero.vic1',
      clave: 'caja1234',
      pista: 'En el POS, escribe 201000001 y Enter para agregar un producto.',
    },
    {
      rol: 'Encargado · tienda Victoria',
      detalle: 'Lo que ve un encargado: pedir reposición al almacén central desde su tienda.',
      usuario: 'tienda.vic',
      clave: 'tienda1234',
      pista: 'Las ventas y pedidos que hagas se guardan en el cierre del día.',
    },
  ],
} as const;
