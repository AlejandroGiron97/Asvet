import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Data, Route, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SeoPagina, SITIO_URL } from '../config/seo';

const CLAVE_DESCRIPCION = 'descripcion';

/** Convierte los datos SEO de una página en las propiedades de su ruta. */
export const seoDeRuta = ({ titulo, descripcion }: SeoPagina): Pick<Route, 'title' | 'data'> => ({
  title: titulo,
  data: { [CLAVE_DESCRIPCION]: descripcion } satisfies Data
});

/** Actualiza título, descripción y canonical en cada cambio de página. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly documento = inject(DOCUMENT);

  override updateTitle(estado: RouterStateSnapshot): void {
    const ruta = estado.root.firstChild;
    this.actualizarTitulo(this.buildTitle(estado));
    this.actualizarDescripcion(ruta?.data[CLAVE_DESCRIPCION]);
    this.actualizarUrl(`${SITIO_URL}/${ruta?.routeConfig?.path ?? ''}`);
  }

  private actualizarTitulo(titulo?: string): void {
    if (!titulo) return;
    this.title.setTitle(titulo);
    this.meta.updateTag({ property: 'og:title', content: titulo });
  }

  private actualizarDescripcion(descripcion?: string): void {
    if (!descripcion) return;
    this.meta.updateTag({ name: 'description', content: descripcion });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
  }

  private actualizarUrl(url: string): void {
    this.meta.updateTag({ property: 'og:url', content: url });
    this.documento.querySelector('link[rel=canonical]')?.setAttribute('href', url);
  }
}
