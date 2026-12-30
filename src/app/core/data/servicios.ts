import { imagen } from '../config/imagenes';
import { Servicio } from '../models/servicio';

export const SERVICIOS: readonly Servicio[] = [
  {
    titulo: 'Consulta Veterinaria',
    descripcion: 'Si tienes dificultades para desplazarte, contamos con servicio a domicilio o atención en nuestra sede equipada.',
    imagen: imagen('consulta_2.webp')
  },
  {
    titulo: 'Hospitalización',
    descripcion: 'Contamos con un área de hospitalización 24/7 diseñada para brindar confort con tecnología de punta.',
    imagen: imagen('hospi.webp')
  },
  {
    titulo: 'Cirugía',
    descripcion: 'Instalaciones adecuadas para esterilizaciones, profilaxis y cirugías de tejidos blandos de alta calidad.',
    imagen: imagen('cirugia.webp')
  },
  {
    titulo: 'Laboratorio',
    descripcion: 'Realizamos toma de muestras con resultados rápidos, ya sea en clínica o desde la comodidad de tu hogar.',
    imagen: imagen('labor.webp')
  },
  {
    titulo: 'Rayos X',
    descripcion: 'Disponemos de equipos de rayos X de alta calidad para garantizar un diagnóstico preciso para tu mascota.',
    imagen: imagen('rax.webp')
  },
  {
    titulo: 'Estética Canina y Felina',
    descripcion: 'Baño, corte, limpieza de oídos y más... ¡Dejamos a tu mejor amigo de película!',
    imagen: imagen('pelu.webp')
  },
  {
    titulo: 'Pet Shop',
    descripcion: 'Amplia variedad de medicamentos, concentrados premium y accesorios de las mejores marcas.',
    imagen: imagen('shop.webp')
  },
  {
    titulo: 'Ecografía',
    descripcion: 'Equipos de última generación y personal calificado garantizando el mejor servicio.',
    imagen: imagen('eco.webp')
  }
];
