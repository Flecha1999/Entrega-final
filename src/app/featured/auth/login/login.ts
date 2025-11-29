import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';

/**
 * Componente de Login
 * Permite a los usuarios autenticarse en el sistema
 */
@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: false
})
export class LoginComponent {
  /** Formulario de login */
  loginForm: FormGroup;

  /** Indica si se está procesando el login */
  loading = false;

  /** Mensaje de error si el login falla */
  errorMessage = '';

  /** Muestra/oculta la contraseña */
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Crea el formulario reactivo con validaciones
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  /**
   * Maneja el submit del formulario
   */
  onSubmit(): void {
    // Limpia mensaje de error
    this.errorMessage = '';

    // Valida que el formulario sea válido
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    // Intenta hacer login
    this.authService.login(this.loginForm.value).subscribe({
      next: (user) => {
        // Login exitoso, redirige según el rol
        if (user.role === 'ADMIN') {
          this.router.navigate(['/students']);
        } else {
          this.router.navigate(['/students']);
        }
      },
      error: (error) => {
        // Login fallido, muestra error
        this.errorMessage = error.message || 'Error al iniciar sesión';
        this.loading = false;
      }
    });
  }

  /**
   * Obtiene el mensaje de error para un campo
   */
  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);

    if (!field?.touched || !field?.errors) {
      return '';
    }

    if (field.errors['required']) {
      return 'Este campo es requerido';
    }

    if (field.errors['minlength']) {
      return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
    }

    return '';
  }
}
