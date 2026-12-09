import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { rstDarkModeSelector, rstPresetOptions } from 'rogers-soft-tech-design/primeng-preset';

declare const __PRIMENG_LICENSE__: string;

// Shared Aura blue preset from rogers-soft-tech-design (ADR-0007).
const BlueTheme = definePreset(Aura, rstPresetOptions);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      license: __PRIMENG_LICENSE__,
      theme: { preset: BlueTheme, options: { darkModeSelector: rstDarkModeSelector } },
    }),
  ],
};
