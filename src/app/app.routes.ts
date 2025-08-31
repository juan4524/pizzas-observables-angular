import { Routes } from '@angular/router'; // Definicion de rutas para la app (Angular Router)
import { ListaPizzasComponent } from './components/lista-pizzas/lista-pizzas.component';
// Componente que se muestra en la ruta de /pizzas

// Rutas registradas en la app.config.ts con provideRouter(routes)
export const routes: Routes = [
  // Ruta raíz, cuando la URL está vacía, redirige a /pizzas
  // pathMatch: 'full' solo da conincidencias cuando la ruta esta vacia
  { path: '', redirectTo: '/pizzas', pathMatch: 'full' },

  // La ruta principal que muestra ListaPizzasComponent en /pizzas
  { path: 'pizzas', component: ListaPizzasComponent },

  // cualquier ruta no reconocida redirige a /pizzas
  // La escribimos al final para no interceptar rutas válidas
  { path: '**', redirectTo: '/pizzas' }
];