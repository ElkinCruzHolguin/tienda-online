import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./pages/login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'registro',
    loadChildren: () =>
      import('./pages/registro/registro.module').then((m) => m.RegistroPageModule),
  },
  {
    path: 'productos',
    loadChildren: () =>
      import('./pages/productos/productos.module').then((m) => m.ProductosPageModule),
  },
  {
    path: 'detalle/:id',
    loadChildren: () =>
      import('./pages/detalle/detalle.module').then((m) => m.DetallePageModule),
  },
  {
    path: 'carrito',
    loadChildren: () =>
      import('./pages/carrito/carrito.module').then((m) => m.CarritoPageModule),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}