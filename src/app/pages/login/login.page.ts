import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private authService: AuthService,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {}

  ngOnInit() {}

  async login() {
    if (!this.email || !this.password) {
      const toast = await this.toastCtrl.create({
        message: 'Completa todos los campos',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Ingresando...' });
    await loading.present();

    const ok = await this.authService.login(this.email, this.password);
    await loading.dismiss();

    if (ok) {
      this.router.navigate(['/productos']);
    } else {
      const toast = await this.toastCtrl.create({
        message: 'Correo o contraseña incorrectos',
        duration: 2000,
        color: 'danger',
      });
      await toast.present();
    }
  }

  irARegistro() {
    this.router.navigate(['/registro']);
  }
}