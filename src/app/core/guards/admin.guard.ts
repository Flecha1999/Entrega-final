import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

/**
 * Guard de administrador
 * Verifica que el usuario sea administrador antes de acceder a una ruta
 *
 * Uso en rutas:
 * { path: 'admin-only', component: AdminComponent, canActivate: [adminGuard] }
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    // Si no está autenticado, redirige a login
    router.navigate(['/auth/login']);
    return false;
  }

  if (authService.isAdmin()) {
    return true;
  }

  // Si está autenticado pero no es admin, redirige a inicio
  router.navigate(['/students']);
  alert('Acceso denegado: Solo administradores pueden acceder a esta sección');
  return false;
};
