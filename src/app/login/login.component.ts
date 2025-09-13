import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../Auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: 'login.component.html',
  styleUrls: ['login.component.scss'],
})
export class LoginComponent {
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
  ]);
  loginForm = new FormGroup({
    email: this.email,
    password: this.password,
  });
  hide = true;
  emptyErrorText = 'You must enter a value';
  emailErrorText = 'Not a valid email';
  passwordErrorText = 'Password need at least 6 characters';
  token: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  getEmailErrorMessage() {
    if (this.email.hasError('required')) {
      return this.emptyErrorText;
    }

    return this.email.hasError('email') ? this.emailErrorText : '';
  }

  onSubmit() {
    const user = {
      email: this.email.value!,
      password: this.password.value!,
    };
    this.authService.logIn(user);
  }

}
