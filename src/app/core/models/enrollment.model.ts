/**
 * Interfaz que define la estructura de una Inscripción
 * Representa la relación muchos-a-muchos entre estudiantes y cursos
 */
export interface Enrollment {
  /** ID único de la inscripción */
  id: number;

  /** ID del estudiante inscrito */
  studentId: number;

  /** ID del curso al que está inscrito */
  courseId: number;

  /** Fecha de inscripción */
  enrollmentDate: Date;
}

/**
 * Interfaz extendida que incluye información completa del estudiante y curso
 * Útil para mostrar información detallada en las vistas
 */
export interface EnrollmentWithDetails extends Enrollment {
  /** Nombre completo del estudiante */
  studentName?: string;

  /** Email del estudiante */
  studentEmail?: string;

  /** Nombre del curso */
  courseName?: string;

  /** Descripción del curso */
  courseDescription?: string;
}
