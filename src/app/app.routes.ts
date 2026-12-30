import { Routes } from '@angular/router';
import { RUTAS } from '@core/config/rutas';
import { SEO } from '@core/config/seo';
import { seoDeRuta } from '@core/services/seo.strategy';

export const routes: Routes = [
  {
    path: RUTAS.inicio,
    ...seoDeRuta(SEO.inicio),
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: RUTAS.empleos,
    ...seoDeRuta(SEO.empleos),
    loadComponent: () => import('./pages/empleos/empleos.component').then(m => m.EmpleosComponent)
  },
  {
    path: RUTAS.especialidades,
    ...seoDeRuta(SEO.especialidades),
    loadComponent: () => import('./pages/especializaciones/especializaciones.component').then(m => m.EspecializacionesComponent)
  },
  { path: '**', redirectTo: RUTAS.inicio }
];
