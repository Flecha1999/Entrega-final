/**
 * Enumeración de roles de usuario en el sistema
 */
export enum UserRole {
  /** Administrador: acceso total al sistema */
  ADMIN = 'ADMIN',

  /** Usuario regular: acceso limitado */
  USER = 'USER'
}

/**
 * Interfaz que define la estructura de un Usuario del sistema
 */
export interface User {
  /** ID único del usuario */
  id: number;

  /** Nombre de usuario para login */
  username: string;

  /** Contraseña del usuario (en producción debería estar hasheada) */
  password: string;

  /** Nombre completo del usuario */
  fullName: string;

  /** Email del usuario */
  email: string;

  /** Rol del usuario (ADMIN o USER) */
  role: UserRole;

  /** Indica si el usuario está activo */
  active: boolean;
}

/**
 * DTO (Data Transfer Object) para el login
 * Solo incluye los campos necesarios para autenticación
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Información de usuario autenticado que se almacena en sesión
 */
export interface AuthUser {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
}
