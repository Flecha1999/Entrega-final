import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { User, UserRole } from '../../../core/models/user.model';

/**
 * Componente para crear o editar usuarios
 * Solo accesible por administradores
 */
@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
  standalone: false
})
export class UserFormComponent implements OnInit {
  /** Formulario de usuario */
  userForm: FormGroup;

  /** Indica si es modo edición (true) o creación (false) */
  isEditMode = false;

  /** ID del usuario en edición */
  userId?: number;

  /** Indica si se está guardando */
  saving = false;

  /** Indica si está cargando datos */
  loading = false;

  /** Lista de roles disponibles */
  roles = [
    { value: UserRole.ADMIN, label: 'Administrador' },
    { value: UserRole.USER, label: 'Usuario' }
  ];

  /** Oculta contraseña */
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      role: [UserRole.USER, Validators.required],
      active: [true]
    });
  }

  ngOnInit(): void {
    // Obtiene el ID de la URL si existe
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.userId = Number(id);
      this.loadUser(this.userId);

      // En modo edición, la contraseña es opcional
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.setValidators([Validators.minLength(6)]);
      this.userForm.get('password')?.updateValueAndValidity();
    }
  }

  /**
   * Carga los datos del usuario para edición
   */
  loadUser(id: number): void {
    this.loading = true;

    this.authService.getUserById(id).subscribe({
      next: (user) => {
        if (user) {
          this.userForm.patchValue({
            username: user.username,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            active: user.active
          });
        } else {
          alert('Usuario no encontrado');
          this.onCancel();
        }
        this.loading = false;
      },
      error: (error) => {
        alert('Error al cargar usuario: ' + error.message);
        this.loading = false;
        this.onCancel();
      }
    });
  }

  /**
   * Maneja el submit del formulario
   */
  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.saving = true;

    if (this.isEditMode && this.userId) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }

  /**
   * Crea un nuevo usuario
   */
  createUser(): void {
    this.authService.createUser(this.userForm.value).subscribe({
      next: () => {
        alert('Usuario creado exitosamente');
        this.router.navigate(['/auth/users']);
      },
      error: (error) => {
        alert('Error al crear usuario: ' + error.message);
        this.saving = false;
      }
    });
  }

  /**
   * Actualiza un usuario existente
   */
  updateUser(): void {
    const formValue = this.userForm.value;

    // Prepara los datos para actualizar
    const updatedUser: User = {
      id: this.userId!,
      username: formValue.username,
      fullName: formValue.fullName,
      email: formValue.email,
      role: formValue.role,
      active: formValue.active,
      // Si no hay contraseña nueva, mantiene la actual (necesitaría cargar la actual)
      password: formValue.password || 'unchanged'
    };

    this.authService.updateUser(updatedUser).subscribe({
      next: () => {
        alert('Usuario actualizado exitosamente');
        this.router.navigate(['/auth/users']);
      },
      error: (error) => {
        alert('Error al actualizar usuario: ' + error.message);
        this.saving = false;
      }
    });
  }

  /**
   * Cancela y vuelve a la lista
   */
  onCancel(): void {
    this.router.navigate(['/auth/users']);
  }

  /**
   * Obtiene el mensaje de error para un campo
   */
  getFieldError(fieldName: string): string {
    const field = this.userForm.get(fieldName);

    if (!field?.touched || !field?.errors) {
      return '';
    }

    if (field.errors['required']) {
      return 'Este campo es requerido';
    }

    if (field.errors['minlength']) {
      const minLength = field.errors['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }

    if (field.errors['email']) {
      return 'Email inválido';
    }

    return '';
  }
}
