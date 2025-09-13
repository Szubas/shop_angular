import { Component } from '@angular/core';
import { AuthService } from '../Auth/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent {
  admin: boolean = false

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.getAdmin().then(admin => {
      this.admin = admin;
    });
  }

  checkUserState() {
    return this.authService.getUserState()
  }

  logout() {
    this.authService.setUserState(false)
    this.authService.clearState()
  }
}
