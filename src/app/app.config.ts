import { ApplicationConfig } from '@angular/core';
import { PreloadAllModules, provideRouter, TitleStrategy, withPreloading } from '@angular/router';
import { routes } from './app.routes';
import { SeoStrategy } from './services/seo.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withPreloading(PreloadAllModules)),
    { provide: TitleStrategy, useExisting: SeoStrategy }
  ]
};
