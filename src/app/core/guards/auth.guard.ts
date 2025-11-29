import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

/**
 * Guard de autenticación
 * Verifica que el usuario esté autenticado antes de acceder a una ruta
 *
 * Uso en rutas:
 * { path: 'ruta-protegida', component: MiComponent, canActivate: [authGuard] }
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Si no está autenticado, redirige a login
  router.navigate(['/auth/login']);
  return false;
};
