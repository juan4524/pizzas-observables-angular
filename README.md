# pizzas observables angular

Readme:
Repositorio: 
En esta práctica se nos pidió hacer un componente que reciba una lista de tareas desde un servicio utilizando un observable y aplicar operadores para filtrar los datos antes de mostrarlos en la plantilla.
Para esto creamos un servicio y un componente que lo consume.
En pizza.service.ts está definida la interface Pizza donde preparamos una lista estática dentro del servicio.
La clase del servicio está marcada con el decorador @Injectable({ providedIn: 'root' }), para que se pueda inyectar en cualquier componente de la aplicación.
La lista estática se expone como Observable<Pizza[]> para que el componente observe esos datos como si vinieran de la red (no usamos API externa).
Para simular latencia usamos of(pizzas).pipe(delay(1000)): esto crea un observable frío que emite una vez la lista y luego completa.

## Services.ts
```ts
@Injectable({
  providedIn: 'root'
})
export class PizzaService {
  
  constructor() { }

  // solo devuelve datos, no permite modificaciones
  obtenerPizzas(): Observable<Pizza[]> {
    const pizzas: Pizza[] = [
      { id: 1, nombre: 'Margarita', ingredientes: ['queso', 'tomate', 'albahaca'], precio: 8.50, tamano: 'mediana', especial: false, cantidadVendida: 15 },
      { id: 2, nombre: 'Pepperoni', ingredientes: ['queso', 'pepperoni', 'tomate'], precio: 10.00, tamano: 'mediana', especial: true, cantidadVendida: 25 },
      { id: 3, nombre: 'Hawaiana', ingredientes: ['queso', 'jamón', 'piña'], precio: 9.50, tamano: 'grande', especial: false, cantidadVendida: 8 },
      { id: 4, nombre: 'Vegetariana', ingredientes: ['queso', 'pimiento', 'cebolla', 'champiñones'], precio: 11.00, tamano: 'mediana', especial: true, cantidadVendida: 12 },
      { id: 5, nombre: 'Cuatro Quesos', ingredientes: ['mozzarella', 'gorgonzola', 'parmesano', 'fontina'], precio: 12.50, tamano: 'grande', especial: true, cantidadVendida: 18 }
    ];

    // Simulamos una llamada HTTP con delay
    return of(pizzas).pipe(delay(1000));
  }
}

Componente: derivamos flujos (filtrado y transformación)

El componente que consumirá el servicio está en el archivo lista-pizzas.component.ts.
Está declarado como standalone y se importó CommonModule para usar las directivas estructurales de Angular que vienen de @angular/common: NgIf, NgForOf, y el metodo pipe AsyncPipe en la plantilla ().
Propiedades de clase (observables):
pizzasFuente$, pizzasEspeciales$, pizzasEspecialesMayusculas$ (todas Observable<Pizza[]>).
Inyección del servicio:
en el constructor: private servicioPizzas: PizzaService.
Operadores usados (antes de la plantilla):
Se usa map de RxJS sobre la emisión (arreglo) y, dentro, Array.filter y Array.map para operar los elementos en cada emisión, todo esto ocurre antes de renderizar la plantilla.

Como se realaciona con la plantilla:

La directiva *ngIf usa el pipe async para suscribirse al observable y exponer el valor con as <variable>.
Ejemplo: *ngIf="pizzasEspecialesMayusculas$ | async as pizzas; else cargando"

| async se suscribe y entrega el último valor.
as pizzas crea la variable local pizzas.
else cargando (opcional) muestra un template alterno mientras no hay datos.

NgIf con | async muestra cuando el observable emite:

*ngIf="pizzasEspecialesMayusculas$ | async as pizzas".

NgForOf recorre pizzas y pinta cada ítem:
*ngFor="let p of pizzas; trackBy: trackById".

trackById(_i, p) { return p.id; } realiza un render.
No se usa uppercase en la vista, los nombres ya llegan en mayúsculas por la transformación del componente.
Las pizzas especiales se distinguen con estilo color dorado.

flujo de transformación:

Tomamos la lista filtrada (pizzasEspeciales$).
Con map(lista => ...) transformamos la emisión completa que es un arreglo.
Con lista.map(...) cambiamos cada pizza, copiamos el objeto y reemplazamos nombre por p.nombre.toUpperCase().
Esto nos da como resultado un Observable<Pizza[]> donde todos los nombres ya vienen en mayúsculas.

onstructor(private servicioPizzas: PizzaService) {}

  ngOnInit(): void {
    this.pizzasFuente$ = this.servicioPizzas.obtenerPizzas().pipe(
      tap(() => console.log('Cargando pizzas del servicio...')),
      /** Evita re-suscripciones al origen “frío” (simula HTTP) */
      shareReplay(1)
    );

    this.pizzasEspeciales$ = this.pizzasFuente$.pipe(
      map(lista => lista.filter(p => p.especial))
    );

    this.pizzasEspecialesMayusculas$ = this.pizzasEspeciales$.pipe(
      map(lista => lista.map(p => ({ ...p, nombre: p.nombre.toUpperCase() })))
    );
  }

  trackById(_index: number, pizza: Pizza) { return pizza.id; }
}

Plantilla:

En la plantilla se usan directivas NgIf, NgForOf y el pipe async.
NgIf con | async obtiene el valor emitido y lo asigna a una variable local.
NgForOf itera esa variable para renderizar cada pizza.

<ul class="lista" *ngIf="pizzasEspecialesMayusculas$ | async as pizzas">
    <li class="item especial" *ngFor="let p of pizzas; trackBy: trackById">

Routes.ts

hacemos una entrada al componente.
Agregamos una ruta /pizzas que apunta al componente.

import { Routes } from '@angular/router';
import { ListaPizzasComponent } from './components/lista-pizzas/lista-pizzas.component';

export const routes: Routes = [
  { path: '', redirectTo: '/pizzas', pathMatch: 'full' },
  { path: 'pizzas', component: ListaPizzasComponent },
  { path: '**', redirectTo: '/pizzas' }
];


Config.ts

Registramos el router y provideHttpClient(), no consumimos una Api HTTP real,


import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]


Referencias:

Angular. (s. f.). AsyncPipe. Angular documentation. Recuperado el 31 de agosto de 2025, de https://angular.dev/api/common/AsyncPipe


RxJS Team. (s. f.). map. RxJS documentation. Recuperado el 31 de agosto de 2025, de https://rxjs.dev/api/operators/map?utm_source


# DesarrolloComponentesObservables

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.15.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
