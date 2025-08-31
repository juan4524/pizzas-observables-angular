// Arranque global, sin AppModule.
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';     // Providers globales (router, http, etc.)
import { AppComponent } from './app/app.component';// Componente raíz

// Arranca la app con el componente raíz y los providers definidos en appConfig.
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));            // si falla aranca el log en la consola