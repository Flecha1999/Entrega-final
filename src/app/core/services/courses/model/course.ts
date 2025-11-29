/**
 * Interfaz que define la estructura de un Curso
 * TypeScript usa interfaces para definir contratos de tipos
 */
export interface Course {
  /** ID único del curso */
  id: number;

  /** Descripción detallada del curso */
  description: string;

  /** Nombre del curso */
  name: string;

  /** Fecha de inicio del curso */
  beginDate: Date;

  /** Fecha de fin del curso */
  endDate: Date;

  /** Estado actual del curso (SCHEDULED, STARTED, COMPLETED) */
  status: CourseStatus;
}

/**
 * Enumeración de estados posibles de un curso
 * Un enum es un tipo especial que define un conjunto de constantes nombradas
 */
export enum CourseStatus {
  /** Curso programado, aún no ha comenzado */
  SCHEDULED = 'SCHEDULED',

  /** Curso en progreso */
  STARTED = 'STARTED',

  /** Curso finalizado */
  COMPLETED = 'COMPLETED'
}