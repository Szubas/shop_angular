import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemsComponent } from './items/items.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { ItemDetailsComponent } from './items/item/item-details/item-details.component';
import { CategoriesComponent } from './categories/categories.component';
import { CartComponent } from './cart/cart.component';
import { PageNotFoundComponent } from './not-found-page/not-found-page.component';
import { canActivateUser, loginActive, canActivateAdmin } from './Auth/auth.guard';
import { UsersComponent } from './users/users.component';

const routes: Routes = [
  {
    path: 'items',
    component: ItemsComponent,
    canActivate: [canActivateUser],
  },
  {
    path: '',
    component: HomeComponent,
    canActivate: [canActivateUser],
  },
  {
    path: 'my-profile',
    component: MyProfileComponent,
    canActivate: [canActivateUser],
  },
  {
    path: 'category',
    component: CategoriesComponent,
    canActivate: [canActivateUser],
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [loginActive],
  },
  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [loginActive],
  },
  {
    path: 'details/:id',
    component: ItemDetailsComponent,
    canActivate: [canActivateUser],
  },
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [canActivateUser],
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [canActivateAdmin],
  },
  {
    path: '**',
    canActivate: [canActivateUser],
    component: PageNotFoundComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
