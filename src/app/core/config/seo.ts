export const SITIO_URL = 'https://asvets.com';

export interface SeoPagina {
  titulo: string;
  descripcion: string;
}

export const SEO = {
  inicio: {
    titulo: 'ASVET | Clínica Veterinaria Manizales y Pereira',
    descripcion: 'ASVET Clínica Veterinaria en Manizales y Pereira. Consulta, cirugía, hospitalización 24/7, laboratorio, ecografía y estética canina. Agenda tu cita por WhatsApp.'
  },
  empleos: {
    titulo: 'Trabaja con nosotros | ASVET Clínica Veterinaria',
    descripcion: 'Vacantes en ASVET Clínica Veterinaria: médico veterinario y auxiliar de veterinaria. Envía tu hoja de vida por WhatsApp.'
  },
  especialidades: {
    titulo: 'Especialidades veterinarias en Manizales y Pereira | ASVET',
    descripcion: 'Ortopedia, neurología, dermatología, cardiología, oftalmología, oncología y más especialidades veterinarias en Manizales y Pereira.'
  }
} as const satisfies Record<string, SeoPagina>;
