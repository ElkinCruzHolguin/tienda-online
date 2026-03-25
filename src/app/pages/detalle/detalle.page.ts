import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ProductosService, Producto } from '../../services/productos.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: false,
})
export class DetallePage implements OnInit {
  producto: Producto | null = null;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private productosService: ProductosService,
    private carritoService: CarritoService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productosService.getProducto(Number(id)).subscribe({
        next: (data) => {
          this.producto = data;
          this.cargando = false;
        },
        error: () => { this.cargando = false; }
      });
    }
  }

  async agregarAlCarrito() {
    if (this.producto) {
      await this.carritoService.agregar(this.producto);
      const toast = await this.toastCtrl.create({
        message: '¡Producto agregado al carrito!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();
    }
  }
}