import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { AuthService, UserRegisterData } from '../Auth/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: 'register.component.html',
  styleUrls: ['register.component.scss'],
})
export class RegisterComponent {
  passwordConf = false;
  email = new FormControl('', [Validators.required, Validators.email, Validators.maxLength(25)]);
  name = new FormControl('', [Validators.required]);
  lastname = new FormControl('', [Validators.required]);
  password = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
  ]);
  passwordConfirm = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
  ]);
  hide = true;
  emptyErrorText = 'You must enter a value';
  emailErrorText = 'Not a valid email';
  passwordErrorText = 'Password need at least 6 characters';
  passwordsErrorText = 'Passwords are not same';
  user!: UserRegisterData;

  constructor(private authService: AuthService) {}

  getEmailErrorMessage() {
    if (this.email.hasError('required')) {
      return this.emptyErrorText;
    }

    return this.email.hasError('email') ? this.emailErrorText : '';
  }

  onSubmit() {
    if (this.password.value === this.passwordConfirm.value) {
      this.user = {
        email: this.email.value!,
        password: this.password.value!,
        name: this.name.value!,
        lastname: this.lastname.value!,
      };
      this.authService.registerUser(this.user);
    } else {
      this.passwordConf = true;
    }
  }
}
