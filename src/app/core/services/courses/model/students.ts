/**
 * Interfaz que define la estructura de un Estudiante
 * TypeScript usa interfaces para definir contratos de tipos
 *
 * NOTA: courseId fue eliminado porque ahora usamos el sistema de inscripciones (Enrollment)
 * que permite relaciones muchos-a-muchos entre estudiantes y cursos
 */
export interface Student {
  /** ID único del estudiante */
  id: number;

  /** Nombre del estudiante */
  firstName: string;

  /** Apellido del estudiante */
  lastName: string;

  /** Email del estudiante (debe ser único) */
  email: string;
}
