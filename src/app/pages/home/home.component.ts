import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { IconoComponent } from '../../components/icono/icono.component';
import { Carrusel } from '../../core/carrusel';
import { SedeId, SEDES, urlCita } from '../../core/contacto';
import { ConversionService } from '../../services/conversion.service';
import { ScrollService } from '../../services/scroll.service';
import { ExperiencesComponent } from './experiences/experiences.component';
import { LocationsComponent } from './locations/locations.component';
import { ServicesComponent } from './services/services.component';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent, ServicesComponent, LocationsComponent, ExperiencesComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private scroll = inject(ScrollService);
  protected conversion = inject(ConversionService);

  readonly sedes = SEDES;
  readonly urlCita = urlCita;
  readonly slides = [1, 2, 3, 4].map(n => ({
    urlDesktop: `img/v2/hero_${n}O.webp`,
    urlMobile: `img/v2/hero_${n}O_movil.webp`
  }));

  sedeActiva = signal<SedeId | 'ambas'>('ambas');
  readonly carrusel = new Carrusel(this.slides.length);

  constructor() {
    // Permite enlazar directo a una sección o a una sola sede: /#sedes, /#manizales, /#pereira
    inject(ActivatedRoute).fragment.pipe(takeUntilDestroyed()).subscribe(fragmento => {
      const sede = SEDES.find(s => s.id === fragmento)?.id;
      this.sedeActiva.set(sede ?? 'ambas');
      if (sede) this.scroll.irASeccion('sedes');
      else if (fragmento) this.scroll.irASeccion(fragmento);
    });
  }

}
