import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { UsersListComponent } from './users-list/users-list';
import { UserFormComponent } from './user-form/user-form';
import { adminGuard } from '../../core/guards/admin.guard';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'users',
    component: UsersListComponent,
    canActivate: [adminGuard] // Solo admin
  },
  {
    path: 'users/new',
    component: UserFormComponent,
    canActivate: [adminGuard] // Solo admin
  },
  {
    path: 'users/edit/:id',
    component: UserFormComponent,
    canActivate: [adminGuard] // Solo admin
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
