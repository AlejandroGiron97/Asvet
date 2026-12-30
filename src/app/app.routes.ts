import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'ASVET | Clínica Veterinaria Manizales y Pereira',
    data: { descripcion: 'ASVET Clínica Veterinaria en Manizales y Pereira. Consulta, cirugía, hospitalización 24/7, laboratorio, ecografía y estética canina. Agenda tu cita por WhatsApp.' },
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'empleos',
    title: 'Trabaja con nosotros | ASVET Clínica Veterinaria',
    data: { descripcion: 'Vacantes en ASVET Clínica Veterinaria: médico veterinario y auxiliar de veterinaria. Envía tu hoja de vida por WhatsApp.' },
    loadComponent: () => import('./components/empleos/empleos.component').then(m => m.EmpleosComponent)
  },
  {
    path: 'especializaciones',
    title: 'Especialidades veterinarias en Manizales y Pereira | ASVET',
    data: { descripcion: 'Ortopedia, neurología, dermatología, cardiología, oftalmología, oncología y más especialidades veterinarias en Manizales y Pereira.' },
    loadComponent: () => import('./pages/especializaciones/especializaciones.component').then(m => m.EspecializacionesComponent)
  },
  { path: '**', redirectTo: '' }
];
