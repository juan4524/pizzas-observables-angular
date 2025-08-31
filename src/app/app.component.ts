// Componente raíz de la aplicación, el layout principal
import { Component } from '@angular/core';
// habilita directivas/pipes comunes (NgIf, NgForOf, AsyncPipe, etc.)
import { CommonModule } from '@angular/common';
// RouterOutlet renderiza la ruta activa; RouterLink / RouterLinkActive para navegación
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',                 // Esta etiqueta se usa en index.html para montar la app
  standalone: true,                     // componente standalone (no necesita NgModule)
  imports: [                            // dependencias disponibles en la plantilla, template
    CommonModule,                       // para directivas estructurales y pipes comunes
    RouterOutlet,                       // directiva <router-outlet> para renderizar rutas
    RouterLink,                         // ditrectiva routerLink para navegación
    RouterLinkActive                    // apñica clase CSS si la ruta está activa
  ],
  templateUrl: './app.component.html',  // plantilla HTML del componente raíz
  styleUrls: ['./app.component.css']    // estilos específicos del componente
})
export class AppComponent {
  title = 'manejador de Tareas';           // título usado en la cabecera (puede cambiarse)
}