import { Component, signal, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './core/services/auth/auth.service';
import { AuthUser } from './core/models/user.model';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Gestión de Cursos');

  /** Usuario autenticado actualmente */
  currentUser: AuthUser | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Se suscribe a los cambios del usuario autenticado
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {
    // Redirige a login si no está autenticado al iniciar
    if (!this.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
    }

    // Suscribe a los cambios de ruta para manejar la autenticación
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Verifica autenticación en cada cambio de ruta
        if (!this.isAuthenticated() && !this.router.url.startsWith('/auth')) {
          this.router.navigate(['/auth/login']);
        }
      });
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  /**
   * Verifica si el usuario actual es administrador
   */
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    const confirmed = confirm('¿Estás seguro de cerrar sesión?');

    if (confirmed) {
      this.authService.logout();
      this.router.navigate(['/auth/login']);
    }
  }
}
