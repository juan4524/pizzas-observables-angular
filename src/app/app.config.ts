// Configuración global de la app para el arranque en modo standalone
import { ApplicationConfig } from '@angular/core';
// Enrutador para registra las rutas definidas en app.routes.ts
import { provideRouter } from '@angular/router';
// Cliente HTTP global (opcional no se uso en esta actividad)
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

// Este objeto se pasa a bootstrapApplication en main.ts
export const appConfig: ApplicationConfig = {
  providers: [
    // Habilitamos rutas para routerLink, router-outlet y navegación
    provideRouter(routes),
    // Opcional dejamos HttpClient disponible si algún servicio lo necesita
    provideHttpClient()
  ]
};