import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { CarritoService, ItemCarrito } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: false,
})
export class CarritoPage implements OnInit {
  items: ItemCarrito[] = [];
  total: number = 0;

  constructor(
    private carritoService: CarritoService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    public router: Router
  ) {}

  ngOnInit() {
    this.carritoService.carrito$.subscribe(items => {
      this.items = items;
      this.total = this.carritoService.getTotal();
    });
  }

  async cambiarCantidad(id: number, cantidad: number) {
    await this.carritoService.cambiarCantidad(id, cantidad);
    this.total = this.carritoService.getTotal();
  }

  async eliminar(id: number) {
    await this.carritoService.eliminar(id);
    const toast = await this.toastCtrl.create({
      message: 'Producto eliminado',
      duration: 1500,
      color: 'warning'
    });
    await toast.present();
  }

  async confirmarCompra() {
    const alert = await this.alertCtrl.create({
      header: '¡Confirmar compra!',
      message: `Total a pagar: $${this.total.toFixed(2)}`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Confirmar',
          handler: async () => {
            await this.carritoService.vaciar();
            const toast = await this.toastCtrl.create({
              message: '¡Compra realizada con éxito!',
              duration: 2500,
              color: 'success'
            });
            await toast.present();
            this.router.navigate(['/productos']);
          }
        }
      ]
    });
    await alert.present();
  }
}