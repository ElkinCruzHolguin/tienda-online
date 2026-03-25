import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductosService, Producto } from '../../services/productos.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: false,
})
export class ProductosPage implements OnInit {
  productos: Producto[] = [];
  cargando: boolean = true;
  usuario: any = null;

  constructor(
    private productosService: ProductosService,
    private authService: AuthService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.usuario = await this.authService.getUsuario();
    this.cargarProductos();
  }

  cargarProductos() {
    this.cargando = true;
    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      }
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/detalle', id]);
  }

  irCarrito() {
    this.router.navigate(['/carrito']);
  }

  async cerrarSesion() {
    await this.authService.logout();
  }
}