import { Injectable, inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from './auth.service';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {}

export const canActivateUser: CanActivateFn = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const userState = authService.getUserState();
  // const userRole = await lastValueFrom(authService.getRole());

  if (userState) {
    return true;
  }

  await inject(Router).navigate(['/login']);
  return false;
};

export const canActivateAdmin: CanActivateFn = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const userState = authService.getUserState();
  let userRole: string | undefined = ''
  try {
    userRole = await authService.getRole().toPromise();
  } catch {
    await inject(Router).navigate(['/login']);
  }

  if (userState && userRole === 'admin') {
    return true;
  }

  await inject(Router).navigate(['/login']);
  return false;
};

export const loginActive: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const userState = inject(AuthService).getUserState();
  if (userState) {
    return inject(Router).navigate(['/my-profile']);
  }
  return true;
};
