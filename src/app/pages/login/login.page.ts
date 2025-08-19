import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {


  username = '';
  password = '';

  constructor(private api: ApiService, 
    private route: Router,
    private alertController: AlertController,
    private storage: Storage) { }

  async ngOnInit() {
    await this.storage.create();
  }

  //loginn
  async login() {
    if (!this.username || !this.password) {
      return this.presentAlert('Campos incompletos', 'Ingresa usuario y contraseña.');
    }
    try {
      const data = { identifier: this.username, password: this.password };
      const res: any = await this.api.login(data);
      await this.storage.set('token', res.jwt);
      await this.storage.set('user', res.user);
      console.log('Usuario autenticado:', res.user);
      this.route.navigateByUrl('/alumnos');
    } catch (err) {
      console.error('Error en login:', err);
      this.presentAlert('Error', 'Usuario o contraseña incorrectos.');
    }
  }
  // const data = {
  //   identifier: this.username,
  //   password: this.password
  // };

  // this.api.login(data).then(async (token: string) => {
  //   console.log('Token recibido:', token);
  //   await this.storage.set('token', token);

  //       const user = await this.api.getMe(token);
  //       console.log('Usuario logueado:', user);

  //       if (user?.role?.type === 'personas_autorizado') {
  //         this.route.navigateByUrl('/alumnos');
  //       } else {
  //         this.presentAlert('Acceso denegado', 'Tu rol no tiene acceso.');
  //         await this.api.logout();
  //       }
  //     })
  //     .catch((error) => {
  //       console.error('Error en login:', error);
  //       this.presentAlert('Error', 'Usuario o contraseña incorrectos.');
  //     });
  // }



    async presentAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}
