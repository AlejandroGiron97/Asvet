import { Sede } from '../models/sede';

/** Mensajes con los que se abre WhatsApp. */
export const MENSAJES = {
  cita: (sede: Sede) => `Hola, quiero agendar una cita en ${sede.nombre}`,
  servicio: (servicio: string) => `Hola, deseo agendar el servicio de ${servicio}.`,
  vacante: (cargo: string) => `Hola, quiero aplicar a la vacante de ${cargo}`,
  pqr: (motivo: string, mensaje: string) => `*${motivo.toUpperCase()}*\n\n${mensaje}`
} as const;
