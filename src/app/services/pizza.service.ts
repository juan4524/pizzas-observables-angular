import { Injectable } from '@angular/core';//decorador para crear servicios, inyectables(fuente estática expuesta como Observable)

import { Observable, of, delay } from 'rxjs';// creamos un observable apartir de unvalor (of), y delay para simular latencia

// Modelo de datos para una pizza
export interface Pizza {
  id: number;
  nombre: string;
  ingredientes: string[];
  precio: number;
  tamano: string; // valores esperados: 'pequeña' | 'mediana' | 'grande'
  especial: boolean;
  cantidadVendida: number;
}

@Injectable({
  providedIn: 'root' // Avilitamos la inyección en toda la app
})
export class PizzaService {
  
  constructor() { }

  // Devuelve la lista de pizzas como Observable, los datos no se modifican
  obtenerPizzas(): Observable<Pizza[]> {
    const pizzas: Pizza[] = [
      { id: 1, nombre: 'Margarita', ingredientes: ['queso', 'tomate', 'albahaca'], precio: 8.50, tamano: 'mediana', especial: false, cantidadVendida: 15 },
      { id: 2, nombre: 'Pepperoni', ingredientes: ['queso', 'pepperoni', 'tomate'], precio: 10.00, tamano: 'mediana', especial: true,  cantidadVendida: 25 },
      { id: 3, nombre: 'Hawaiana',  ingredientes: ['queso', 'jamón', 'piña'],        precio: 9.50, tamano: 'grande',  especial: false, cantidadVendida: 8  },
      { id: 4, nombre: 'Vegetariana',ingredientes: ['queso', 'pimiento', 'cebolla', 'champiñones'], precio: 11.00, tamano: 'mediana', especial: true,  cantidadVendida: 12 },
      { id: 5, nombre: 'Cuatro Quesos', ingredientes: ['mozzarella', 'gorgonzola', 'parmesano', 'fontina'], precio: 12.50, tamano: 'grande', especial: true, cantidadVendida: 18 }
    ];

    // simulamos una llamda http, emite la lista tras 1s y completa (observable "frío")
    return of(pizzas).pipe(delay(1000));
  }
}