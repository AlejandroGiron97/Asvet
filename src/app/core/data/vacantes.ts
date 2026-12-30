import { imagen } from '../config/imagenes';
import { Vacante } from '../models/vacante';

export const VACANTES: readonly Vacante[] = [
  {
    titulo: 'Médico(a) Veterinario',
    cargo: 'Médico Veterinario',
    descripcion: 'Buscamos profesionales apasionados para atención clínica, diagnóstico y urgencias. Si tienes vocación de servicio, ¡queremos conocerte!',
    imagen: imagen('medvet.webp')
  },
  {
    titulo: 'Auxiliar de Veterinaria',
    cargo: 'Auxiliar Veterinario',
    descripcion: 'Buscamos apoyo para el área médica. Si tienes experiencia en manejo de pacientes, toma de muestras y hospitalización, este es tu lugar.',
    imagen: imagen('auxvet.webp')
  }
];
