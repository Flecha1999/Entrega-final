import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map, delay } from 'rxjs/operators';
import { User, UserRole, LoginRequest, AuthUser } from '../../models/user.model';

/**
 * Servicio de autenticación y gestión de usuarios
 * Maneja login, logout, permisos y gestión de usuarios (CRUD)
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /**
   * Lista de usuarios del sistema (simulando base de datos)
   * NOTA: Las contraseñas están en texto plano solo para demostración.
   * En producción SIEMPRE deben estar hasheadas (bcrypt, etc.)
   */
  private users: User[] = [
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      fullName: 'Administrador del Sistema',
      email: 'admin@example.com',
      role: UserRole.ADMIN,
      active: true
    },
    {
      id: 2,
      username: 'usuario',
      password: 'usuario123',
      fullName: 'Usuario Regular',
      email: 'usuario@example.com',
      role: UserRole.USER,
      active: true
    }
  ];

  /**
   * BehaviorSubject que mantiene el estado del usuario autenticado
   * null = no hay usuario autenticado
   *
   * BehaviorSubject vs Subject:
   * - Siempre tiene un valor actual (incluso si es null)
   * - Los nuevos suscriptores reciben inmediatamente el último valor
   */
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(
    this.loadUserFromStorage()
  );

  /**
   * Observable público del usuario actual
   * Los componentes se suscriben a esto para saber si hay usuario autenticado
   */
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {}

  /**
   * Intenta autenticar un usuario con credenciales
   * @param credentials - Usuario y contraseña
   * @returns Observable con el usuario autenticado o error
   */
  login(credentials: LoginRequest): Observable<AuthUser> {
    // Simula delay de red (como si fuera una llamada HTTP real)
    return of(credentials).pipe(
      delay(500), // Espera 500ms para simular red
      map(() => {
        // Busca el usuario por username
        const user = this.users.find(
          u => u.username === credentials.username && u.active
        );

        // Valida credenciales
        if (!user || user.password !== credentials.password) {
          throw new Error('Usuario o contraseña incorrectos');
        }

        // Crea el objeto de usuario autenticado (sin contraseña)
        const authUser: AuthUser = {
          id: user.id,
          username: user.username,
          fullName: user.fullName,
          email: user.email,
          role: user.role
        };

        // Guarda en localStorage para persistir sesión
        this.saveUserToStorage(authUser);

        // Emite el nuevo usuario autenticado
        this.currentUserSubject.next(authUser);

        return authUser;
      })
    );
  }

  /**
   * Cierra la sesión del usuario actual
   */
  logout(): void {
    // Limpia localStorage
    localStorage.removeItem('currentUser');

    // Emite null para indicar que no hay usuario autenticado
    this.currentUserSubject.next(null);
  }

  /**
   * Obtiene el usuario actualmente autenticado (valor actual, no observable)
   * @returns Usuario autenticado o null
   */
  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  /**
   * Verifica si hay un usuario autenticado
   */
  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  /**
   * Verifica si el usuario actual es administrador
   */
  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === UserRole.ADMIN;
  }

  /**
   * Verifica si el usuario actual es usuario regular
   */
  isUser(): boolean {
    const user = this.getCurrentUser();
    return user?.role === UserRole.USER;
  }

  /**
   * Verifica si el usuario tiene un rol específico
   */
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  // ==================== GESTIÓN DE USUARIOS (SOLO ADMIN) ====================

  /**
   * Obtiene todos los usuarios (solo admin)
   * @returns Observable con lista de usuarios
   */
  getAllUsers(): Observable<User[]> {
    if (!this.isAdmin()) {
      return throwError(() => new Error('Acceso denegado: solo administradores'));
    }

    // Retorna copia del array para evitar modificaciones directas
    return of([...this.users]).pipe(delay(300));
  }

  /**
   * Obtiene un usuario por ID
   */
  getUserById(id: number): Observable<User | undefined> {
    if (!this.isAdmin()) {
      return throwError(() => new Error('Acceso denegado: solo administradores'));
    }

    return of(this.users.find(u => u.id === id)).pipe(delay(200));
  }

  /**
   * Crea un nuevo usuario (solo admin)
   */
  createUser(user: Omit<User, 'id'>): Observable<User> {
    if (!this.isAdmin()) {
      return throwError(() => new Error('Acceso denegado: solo administradores'));
    }

    // Valida que el username no exista
    if (this.users.some(u => u.username === user.username)) {
      return throwError(() => new Error('El nombre de usuario ya existe'));
    }

    // Valida que el email no exista
    if (this.users.some(u => u.email === user.email)) {
      return throwError(() => new Error('El email ya está registrado'));
    }

    // Crea el nuevo usuario con ID autogenerado
    const newUser: User = {
      ...user,
      id: Date.now() // Genera ID único basado en timestamp
    };

    this.users.push(newUser);

    return of(newUser).pipe(delay(300));
  }

  /**
   * Actualiza un usuario existente (solo admin)
   */
  updateUser(updatedUser: User): Observable<User> {
    if (!this.isAdmin()) {
      return throwError(() => new Error('Acceso denegado: solo administradores'));
    }

    const index = this.users.findIndex(u => u.id === updatedUser.id);

    if (index === -1) {
      return throwError(() => new Error('Usuario no encontrado'));
    }

    // Valida username único (excluyendo el usuario actual)
    if (this.users.some(u => u.username === updatedUser.username && u.id !== updatedUser.id)) {
      return throwError(() => new Error('El nombre de usuario ya existe'));
    }

    // Valida email único (excluyendo el usuario actual)
    if (this.users.some(u => u.email === updatedUser.email && u.id !== updatedUser.id)) {
      return throwError(() => new Error('El email ya está registrado'));
    }

    this.users[index] = updatedUser;

    return of(updatedUser).pipe(delay(300));
  }

  /**
   * Elimina un usuario (solo admin)
   * No permite eliminar al propio usuario administrador
   */
  deleteUser(id: number): Observable<void> {
    if (!this.isAdmin()) {
      return throwError(() => new Error('Acceso denegado: solo administradores'));
    }

    const currentUser = this.getCurrentUser();

    // No permite eliminar el usuario actual
    if (currentUser?.id === id) {
      return throwError(() => new Error('No puedes eliminar tu propio usuario'));
    }

    this.users = this.users.filter(u => u.id !== id);

    return of(undefined).pipe(delay(300));
  }

  // ==================== UTILIDADES PRIVADAS ====================

  /**
   * Guarda el usuario en localStorage para persistir la sesión
   */
  private saveUserToStorage(user: AuthUser): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  /**
   * Carga el usuario desde localStorage al iniciar la aplicación
   */
  private loadUserFromStorage(): AuthUser | null {
    const userJson = localStorage.getItem('currentUser');

    if (userJson) {
      try {
        return JSON.parse(userJson) as AuthUser;
      } catch (e) {
        // Si hay error al parsear, limpia el storage
        localStorage.removeItem('currentUser');
        return null;
      }
    }

    return null;
  }
}
