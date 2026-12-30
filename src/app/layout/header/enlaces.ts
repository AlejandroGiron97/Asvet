import { Ruta, RUTAS, Seccion, SECCIONES } from '@core/config/rutas';

export interface Enlace {
  texto: string;
  emoji: string;
  ruta: Ruta;
  seccion?: Seccion;
}

export const ENLACE_INICIO: Enlace = { texto: 'Inicio', emoji: '🏠', ruta: RUTAS.inicio };

export const ENLACES: readonly Enlace[] = [
  ENLACE_INICIO,
  { texto: 'Servicios', emoji: '🐾', ruta: RUTAS.inicio, seccion: SECCIONES.servicios },
  { texto: 'Especialidades', emoji: '🩺', ruta: RUTAS.especialidades },
  { texto: 'Nuestras Sedes', emoji: '🏥', ruta: RUTAS.inicio, seccion: SECCIONES.sedes },
  { texto: 'Trabaja con nosotros', emoji: '💼', ruta: RUTAS.empleos }
];
