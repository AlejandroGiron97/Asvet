import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, TitleStrategy, withPreloading } from '@angular/router';
import { Analitica, GoogleAdsAnalitica } from '@core/services/analitica';
import { SeoStrategy } from '@core/services/seo.strategy';
import { ThemeService } from '@core/services/theme.service';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideAppInitializer(() => inject(ThemeService).aplicarSegunHora()),
    { provide: TitleStrategy, useExisting: SeoStrategy },
    { provide: Analitica, useExisting: GoogleAdsAnalitica }
  ]
};
