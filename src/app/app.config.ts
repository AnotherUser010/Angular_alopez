import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

/*
 * importa la función proveedora desde el paquete oficial de 
 *  Angular para HTTP. 
 *  Agregar lo siguiente:
 */
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay()),

    /**
     * Registrar el servicio HTTP a nivel global en toda 
     * la aplicación.
     * Agregar lo siguiente:
     */
     provideHttpClient()
  ]
};
