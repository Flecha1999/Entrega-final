import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { User } from '../../../core/models/user.model';

/**
 * Componente para listar y gestionar usuarios
 * Solo accesible por administradores
 */
@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.html',
  styleUrls: ['./users-list.css'],
  standalone: false
})
export class UsersListComponent implements OnInit {
  /** Lista de usuarios */
  users: User[] = [];

  /** Columnas a mostrar en la tabla */
  displayedColumns: string[] = ['id', 'username', 'fullName', 'email', 'role', 'active', 'actions'];

  /** Indica si está cargando datos */
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Carga la lista de usuarios
   */
  loadUsers(): void {
    this.loading = true;
    this.authService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        alert('Error al cargar usuarios: ' + error.message);
        this.loading = false;
      }
    });
  }

  /**
   * Navega al formulario para crear un nuevo usuario
   */
  onCreateUser(): void {
    this.router.navigate(['/auth/users/new']);
  }

  /**
   * Navega al formulario para editar un usuario
   */
  onEditUser(user: User): void {
    this.router.navigate(['/auth/users/edit', user.id]);
  }

  /**
   * Elimina un usuario (con confirmación)
   */
  onDeleteUser(user: User): void {
    const confirmed = confirm(
      `¿Estás seguro de eliminar el usuario "${user.fullName}" (${user.username})?`
    );

    if (confirmed) {
      this.authService.deleteUser(user.id).subscribe({
        next: () => {
          alert('Usuario eliminado exitosamente');
          this.loadUsers(); // Recarga la lista
        },
        error: (error) => {
          alert('Error al eliminar usuario: ' + error.message);
        }
      });
    }
  }

  /**
   * Obtiene la etiqueta de rol para mostrar
   */
  getRoleLabel(role: string): string {
    return role === 'ADMIN' ? 'Administrador' : 'Usuario';
  }

  /**
   * Obtiene el color del chip de rol
   */
  getRoleColor(role: string): string {
    return role === 'ADMIN' ? 'accent' : 'primary';
  }
}
