import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITIO = 'https://asvets.com';

/** Actualiza título, descripción y canonical en cada ruta (ver app.routes.ts). */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  override updateTitle(estado: RouterStateSnapshot): void {
    const titulo = this.buildTitle(estado);
    const ruta = estado.root.firstChild;
    const descripcion: string | undefined = ruta?.data['descripcion'];
    const url = `${SITIO}/${ruta?.routeConfig?.path ?? ''}`;

    if (titulo) {
      this.title.setTitle(titulo);
      this.meta.updateTag({ property: 'og:title', content: titulo });
    }
    if (descripcion) {
      this.meta.updateTag({ name: 'description', content: descripcion });
      this.meta.updateTag({ property: 'og:description', content: descripcion });
    }
    this.meta.updateTag({ property: 'og:url', content: url });
    this.document.querySelector('link[rel=canonical]')?.setAttribute('href', url);
  }
}
