import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { MENSAJES } from '@core/config/mensajes';
import { SECCIONES } from '@core/config/rutas';
import { HERO } from '@core/data/galerias';
import { esSedeId, SEDES } from '@core/data/sedes';
import { Sede } from '@core/models/sede';
import { ScrollService } from '@core/services/scroll.service';
import { crearCarrusel } from '@core/utils/carrusel';
import { urlWhatsApp } from '@core/utils/whatsapp';
import { BotonPausaComponent } from '@shared/boton-pausa/boton-pausa.component';
import { EnlaceContactoDirective } from '@shared/enlace-contacto/enlace-contacto.directive';
import { IconoComponent } from '@shared/icono/icono.component';
import { EsqueletoSeccionComponent } from './esqueleto-seccion/esqueleto-seccion.component';
import { ExperiencesComponent } from './experiences/experiences.component';
import { LocationsComponent } from './locations/locations.component';
import { ServicesComponent } from './services/services.component';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BotonPausaComponent, EnlaceContactoDirective, EsqueletoSeccionComponent, IconoComponent,
    ServicesComponent, LocationsComponent, ExperiencesComponent
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private readonly scroll = inject(ScrollService);
  private readonly fragmento = toSignal(inject(ActivatedRoute).fragment, { initialValue: null });

  protected readonly secciones = SECCIONES;
  protected readonly slides = HERO;
  protected readonly carrusel = crearCarrusel(this.slides.length);
  protected readonly sedes = SEDES;

  /** Sede pedida en la URL (/#manizales, /#pereira); null muestra todas. */
  readonly sedeActiva = computed(() => {
    const fragmento = this.fragmento();
    return esSedeId(fragmento) ? fragmento : null;
  });

  constructor() {
    effect(() => {
      const seccion = this.sedeActiva() ? SECCIONES.sedes : this.fragmento();
      if (seccion) this.scroll.irASeccion(seccion);
    });
  }

  protected urlCita(sede: Sede): string {
    return urlWhatsApp(sede.whatsapp, MENSAJES.cita(sede));
  }
}
