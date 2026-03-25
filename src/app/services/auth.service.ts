import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage, private router: Router) {
    this.init();
  }

  async init() {
    this._storage = await this.storage.create();
  }

  async login(email: string, password: string): Promise<boolean> {
    const usuarios = await this._storage?.get('usuarios') || [];
    const usuario = usuarios.find((u: any) => u.email === email && u.password === password);
    if (usuario) {
      await this._storage?.set('token', btoa(email));
      await this._storage?.set('usuario_actual', usuario);
      return true;
    }
    return false;
  }

  async registro(nombre: string, email: string, password: string): Promise<boolean> {
    const usuarios = await this._storage?.get('usuarios') || [];
    const existe = usuarios.find((u: any) => u.email === email);
    if (existe) return false;
    usuarios.push({ nombre, email, password });
    await this._storage?.set('usuarios', usuarios);
    return true;
  }

  async logout() {
    await this._storage?.remove('token');
    await this._storage?.remove('usuario_actual');
    this.router.navigate(['/login']);
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this._storage?.get('token');
    return !!token;
  }

  async getUsuario() {
    return await this._storage?.get('usuario_actual');
  }
}