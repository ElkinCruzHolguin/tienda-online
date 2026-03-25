import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false,
})
export class RegistroPage implements OnInit {
  nombre: string = '';
  email: string = '';
  password: string = '';
  confirmar: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async registrar() {
    if (!this.nombre || !this.email || !this.password || !this.confirmar) {
      const toast = await this.toastCtrl.create({
        message: 'Completa todos los campos',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
      return;
    }

    if (this.password !== this.confirmar) {
      const toast = await this.toastCtrl.create({
        message: 'Las contraseñas no coinciden',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
      return;
    }

    const ok = await this.authService.registro(this.nombre, this.email, this.password);

    if (ok) {
      const toast = await this.toastCtrl.create({
        message: '¡Cuenta creada! Ya puedes iniciar sesión',
        duration: 2000,
        color: 'success',
      });
      await toast.present();
      this.router.navigate(['/login']);
    } else {
      const toast = await this.toastCtrl.create({
        message: 'Este correo ya está registrado',
        duration: 2000,
        color: 'warning',
      });
      await toast.present();
    }
  }

  irALogin() {
    this.router.navigate(['/login']);
  }
}