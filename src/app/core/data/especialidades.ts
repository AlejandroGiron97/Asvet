import { imagen } from '../config/imagenes';
import { Servicio } from '../models/servicio';

export const ESPECIALIDADES: readonly Servicio[] = [
  {
    titulo: 'Ortopedia',
    descripcion: 'Tratamiento de fracturas, problemas articulares y afecciones del sistema musculoesquelético.',
    imagen: imagen('orto.webp')
  },
  {
    titulo: 'Neurología',
    descripcion: 'Atención especializada en problemas del sistema nervioso, convulsiones y columna vertebral.',
    imagen: imagen('neuro.webp')
  },
  {
    titulo: 'Dermatología',
    descripcion: 'Cuidado experto para problemas de piel, alergias crónicas y enfermedades del pelaje.',
    imagen: imagen('derma.webp')
  },
  {
    titulo: 'Cardiología',
    descripcion: 'Diagnóstico y tratamiento de enfermedades del corazón y sistema circulatorio.',
    imagen: imagen('cardio.webp')
  },
  {
    titulo: 'Oftalmología',
    descripcion: 'Cuidado experto para problemas oculares, enfermedades de la visión y afecciones como infecciones, irritaciones y cataratas.',
    imagen: imagen('ofta.webp')
  },
  {
    titulo: 'Oncología',
    descripcion: 'Diagnóstico y tratamiento del cáncer, incluyendo tumores y su manejo integral.',
    imagen: imagen('onco.webp')
  },
  {
    titulo: 'Nutrición',
    descripcion: 'Planificación y control de la alimentación para mantener la salud y el bienestar.',
    imagen: imagen('nutri.webp')
  },
  {
    titulo: 'Nefrología',
    descripcion: 'Diagnóstico y tratamiento de enfermedades renales y del sistema urinario.',
    imagen: imagen('nefro.webp')
  },
  {
    titulo: 'Etología',
    descripcion: 'Estudio y manejo del comportamiento animal para mejorar su bienestar y convivencia.',
    imagen: imagen('etolo.webp')
  },
  {
    titulo: 'Gastroenterología',
    descripcion: 'Diagnóstico y tratamiento de enfermedades del sistema digestivo.',
    imagen: imagen('gastro.webp')
  },
  {
    titulo: 'Medicina Interna',
    descripcion: 'Diagnóstico y tratamiento integral de enfermedades internas.',
    imagen: imagen('mediInter.webp')
  },
  {
    titulo: 'Odontología',
    descripcion: 'Cuidado y tratamiento de la salud dental, incluyendo limpieza, prevención y enfermedades bucales.',
    imagen: imagen('denta.webp')
  }
];
