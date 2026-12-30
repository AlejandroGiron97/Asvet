/** Rutas de la aplicación. Es el único lugar donde se escriben. */
export const RUTAS = {
  inicio: '',
  empleos: 'empleos',
  especialidades: 'especializaciones'
} as const;

/** Secciones del inicio: su valor es el id en el HTML y el fragmento de la URL. */
export const SECCIONES = {
  servicios: 'servicios',
  sedes: 'sedes'
} as const;

export type Ruta = (typeof RUTAS)[keyof typeof RUTAS];
export type Seccion = (typeof SECCIONES)[keyof typeof SECCIONES];
