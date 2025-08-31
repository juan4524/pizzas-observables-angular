
import { Component, OnInit } from '@angular/core';// ciclo de vida OnInit componente standalone que lista pizzas y aplica operadores RxJS

import { CommonModule } from '@angular/common';// avilita las directivas estructurales y pipes comunes (NgIf, NgForOf, AsyncPipe, etc.)

import { Observable } from 'rxjs';// flujo de datos asíncrono (lista de pizzas)
import { map, tap, shareReplay } from 'rxjs/operators';// operadores para transformar, filtrar, depurar y compartir emisiones (no modificamos el contenido, solo comentamos)

import { PizzaService, Pizza } from '../../services/pizza.service';// Servicio de datos y modelo Pizza

@Component({
  selector: 'app-lista-pizzas',          // etiqueta que se usa en el template del padre/ruta
  standalone: true,                      // componente standalone 
  imports: [CommonModule],               // dirctivas NgIf, NgForOf y AsyncPipe en la vista
  templateUrl: './lista-pizzas.component.html',
  styleUrls: ['./lista-pizzas.component.css']
})
export class ListaPizzasComponent implements OnInit { 
/** Obtiene los datos tal como vienen del servicio (se comparte con shareReplay(1)) */
pizzasFuente$!: Observable<Pizza[]>;

/** Resultado 1: solo pizzas marcadas como especiales */
pizzasEspeciales$!: Observable<Pizza[]>;

/** Resultado 2: especiales con el nombre en MAYÚSCULAS */
pizzasEspecialesMayusculas$!: Observable<Pizza[]>;
  // Inyección del servicio que expone la lista estática como Observable<Pizza[]>
  constructor(private servicioPizzas: PizzaService) {}

  ngOnInit(): void {
    // Pipeline base. lista completa de pizzas (sin modificar)
    // trae la lista original del servico, tap() solo para log; shareReplay(1) evita evita repetir el origen si la vista se suscribe varias veces.
    // se resuscribe al origen “frío” cuando se usa la vista | async en varias secciones.
    this.pizzasFuente$ = this.servicioPizzas.obtenerPizzas().pipe(
      tap(() => console.log('Cargando pizzas del servicio...')),
      /**  evita resuscribirse al origen “frío” (simula HTTP) */
      shareReplay(1)
    );

    // Pipeline 1 filtrado dentro de la emision (arreglo):
    // map(RxJS) transforma la emisión; adentro usamos el Array.filter para dejar solo las pizzas especiales.
    this.pizzasEspeciales$ = this.pizzasFuente$.pipe(
      map(lista => lista.filter(p => p.especial))
    );

    // Pipeline 2 transformacion dentro de la emisión (arreglo):
    // partimos de las pizzas especiales con Array.map le ponemos el nombre en MAYÚSCULAS.
    // upperxcase no se aplica en la vista, ya llega transformado.
    this.pizzasEspecialesMayusculas$ = this.pizzasEspeciales$.pipe(
      map(lista => lista.map(p => ({ ...p, nombre: p.nombre.toUpperCase() })))
    );
  }

  // Lo usa la directiva *ngFor para mejorar rendimiento (identifica cada item por su id)
  trackById(_index: number, pizza: Pizza) { return pizza.id; }
}