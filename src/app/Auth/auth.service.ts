import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { LocalService } from '../shared/local.service';

export interface UserData {
  email: string;
  password: string;
}

export interface Token {
  token: string;
}

export interface UserDb {
  email: string;
  name: string;
  lastname: string;
  role: string;
  isactive: boolean;
}

export interface UserRegisterData {
  email: string;
  password: string;
  name: string;
  lastname: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user?: UserData;
  userId?: number;
  isUserLogin: boolean = false;
  userRole: string = 'user';

  constructor(private router: Router, private http: HttpClient, private localStorage: LocalService) {
  }

  getAllUsers() {
    let headers = {
      Authorization: `Bearer ${this.getToken()}`,
    };
    return this.http.get<UserDb[]>('http://localhost:5185/account', {
      headers: headers,
    });
  }

  setUserActive(email: string) {
    let headers = {
      Authorization: `Bearer ${this.getToken()}`,
    };

    this.http
      .put(
        `http://localhost:5185/active/${email}`,
        {},
        {
          headers: headers,
        }
      )
      .subscribe({
        next: (res) => console.log(res),
        error: (err) => console.log(err),
      });
  }

  setUserDeactive(email: string) {
    let headers = {
      Authorization: `Bearer ${this.getToken()}`,
    };
    this.http
      .put(
        `http://localhost:5185/deactive/${email}`,
        {},
        {
          headers: headers,
        }
      )
      .subscribe({
        next: (res) => console.log(res),
        error: (err) => console.log(err),
      });
  }

  registerUser(user: UserRegisterData) {
    this.http
      .post<UserRegisterData>('http://localhost:5185/account/register', {
        email: user.email,
        password: user.password,
        name: user.name,
        lastname: user.lastname,
      })
      .subscribe({
        next: () => {
          this.logIn({
            email: user.email,
            password: user.password,
          });
        },
        error: (error) => {
          console.log(error);
        },
      });
    this.router.navigate(['/login']);
  }

  deleteUser(email: string) {
    let headers = {
      Authorization: `Bearer ${this.getToken()}`,
    };
    this.http.get<number>(`http://localhost:5185/account/${email}`).subscribe({
      next: (res) =>
        this.http
          .delete(`http://localhost:5185/account/${res}`, {
            headers: headers,
          })
          .subscribe({
            next: (res) => console.log(res),
            error: (err) => console.log(err),
          }),
    });
  }

  async deleteLoggedUser() {
    let headers = {
      Authorization: `Bearer ${this.getToken()}`,
    };
    let activeUser = await this.getActiveUser();
    this.http
      .delete(`http://localhost:5185/account/${activeUser}`, {
        headers: headers,
      })
      .subscribe({
        next: (res) => {
          console.log(res);
          this.clearState();
          this.router.navigate(['/login']);
        },
        error: (err) => console.log(err),
      });
  }

  async logIn(user: UserData) {
    localStorage.setItem('user', user.email);
    let role = await lastValueFrom(this.getRole());
    if (role !== 'deactived') {
      this.http
        .post<Token>('http://localhost:5185/account/login', user)
        .subscribe((response) => {
          const token = (<any>response).token;
          if (token !== '') {
            localStorage.setItem('jwt', token);
            localStorage.setItem('user', user.email);
            this.setUserState(true);
            this.router.navigate([`/`]);
          }
        });
    } else {
      alert('User account deactived!');
    }
  }

  async getAdmin() {
    try {
      const role = await lastValueFrom(this.getRole());
      return role === 'admin';
    } catch (error) {
      console.error('Error getting role:', error);
      return false;
    }
  }

  getRole() {
    let mail = localStorage.getItem('user');
    return this.http.get(`http://localhost:5185/account/role/${mail}`, {
      responseType: 'text',
    });
  }

  getToken() {
    return localStorage.getItem('jwt');
  }

  getUserState() {
    this.isUserLogin = localStorage.getItem('userLogged') === 'true';
    return this.isUserLogin;
  }

  async getActiveUser() {
    try {
      const activeUser = localStorage.getItem('user');
      const userDb = await lastValueFrom(
        this.http.get<number>(`http://localhost:5185/account/${activeUser}`)
      );
      this.userId = userDb;
      return this.userId;
    } catch (error) {
      console.log('Error:', error);
      throw error;
    }
  }

  setUserState(state: boolean) {
    if (state) {
      localStorage.setItem('userLogged', 'true');
    } else {
      localStorage.setItem('userLogged', 'false');
    }
  }

  clearState() {
    localStorage.removeItem('jwt');
    localStorage.removeItem('user');
    this.setUserState(false);
    this.router.navigate(['/login']);
    this.userRole = '';
  }
}
