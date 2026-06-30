export type NavRoute = {
  name: string;
  route: string;
  dropdown?: { name: string; route: string }[];
};

export const navRoutesAndNames: NavRoute[] = [
  {
    name: 'Inicio',
    route: '/',
  },
  {
    name: 'Nosotros',
    route: '/nosotros',
  },
  {
    name: 'Servicios',
    route: '/servicios',
    dropdown: [
      { name: 'Gerencia reproductiva', route: '/servicios/gerencia-programas-reproductivos' },
      { name: 'Chequeos y ecografía', route: '/servicios/chequeos-reproductivos-ecografia' },
      { name: 'Transferencia de embriones', route: '/servicios/transferencia-embriones' },
      { name: 'IATF', route: '/servicios/inseminacion-artificial-iatf' },
      { name: 'Aspiración folicular', route: '/servicios/aspiracion-folicular' },
      { name: 'Maquila de embriones', route: '/servicios/maquila-embriones' },
      { name: 'Venta de genética', route: '/servicios/venta-genetica' },
      { name: 'Capacitaciones', route: '/servicios/capacitaciones' },
      { name: 'Software Ganadero', route: '/servicios/software-ganadero' },
    ],
  },
  {
    name: 'Blog',
    route: '/blog',
  },
  {
    name: 'Contacto',
    route: '/contacto',
  },
];
