import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject } from 'rxjs';
import { Producto } from './productos.service';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private _storage: Storage | null = null;
  private carritoSubject = new BehaviorSubject<ItemCarrito[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    this._storage = await this.storage.create();
    const guardado = await this._storage.get('carrito') || [];
    this.carritoSubject.next(guardado);
  }

  async agregar(producto: Producto) {
    const items = this.carritoSubject.value;
    const index = items.findIndex(i => i.producto.id === producto.id);
    if (index >= 0) {
      items[index].cantidad++;
    } else {
      items.push({ producto, cantidad: 1 });
    }
    await this._storage?.set('carrito', items);
    this.carritoSubject.next([...items]);
  }

  async eliminar(productoId: number) {
    const items = this.carritoSubject.value.filter(i => i.producto.id !== productoId);
    await this._storage?.set('carrito', items);
    this.carritoSubject.next([...items]);
  }

  async cambiarCantidad(productoId: number, cantidad: number) {
    const items = this.carritoSubject.value;
    const index = items.findIndex(i => i.producto.id === productoId);
    if (index >= 0) {
      if (cantidad <= 0) {
        await this.eliminar(productoId);
        return;
      }
      items[index].cantidad = cantidad;
      await this._storage?.set('carrito', items);
      this.carritoSubject.next([...items]);
    }
  }

  getTotal(): number {
    return this.carritoSubject.value.reduce(
      (total, item) => total + item.producto.price * item.cantidad, 0
    );
  }

  getCantidadTotal(): number {
    return this.carritoSubject.value.reduce(
      (total, item) => total + item.cantidad, 0
    );
  }

  async vaciar() {
    await this._storage?.set('carrito', []);
    this.carritoSubject.next([]);
  }
}