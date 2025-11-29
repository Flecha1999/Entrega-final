import { Enrollment } from '../../models/enrollment.model';

/**
 * Datos mock de inscripciones para desarrollo
 * Representa la relación entre estudiantes y cursos
 */
export const ENROLLMENTS_MOCK: Enrollment[] = [
  {
    id: 1,
    studentId: 1, // John Doe
    courseId: 1,  // Angular Fundamentals
    enrollmentDate: new Date('2024-01-15')
  },
  {
    id: 2,
    studentId: 1, // John Doe
    courseId: 2,  // TypeScript Advanced
    enrollmentDate: new Date('2024-01-20')
  },
  {
    id: 3,
    studentId: 2, // Jane Smith
    courseId: 1,  // Angular Fundamentals
    enrollmentDate: new Date('2024-01-16')
  },
  {
    id: 4,
    studentId: 2, // Jane Smith
    courseId: 3,  // RxJS Mastery
    enrollmentDate: new Date('2024-02-01')
  },
  {
    id: 5,
    studentId: 3, // Bob Johnson
    courseId: 2,  // TypeScript Advanced
    enrollmentDate: new Date('2024-01-18')
  },
  {
    id: 6,
    studentId: 4, // Alice Williams
    courseId: 1,  // Angular Fundamentals
    enrollmentDate: new Date('2024-01-17')
  },
  {
    id: 7,
    studentId: 4, // Alice Williams
    courseId: 3,  // RxJS Mastery
    enrollmentDate: new Date('2024-02-05')
  },
  {
    id: 8,
    studentId: 5, // Charlie Brown
    courseId: 2,  // TypeScript Advanced
    enrollmentDate: new Date('2024-01-19')
  }
];
