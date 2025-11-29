import { Course, CourseStatus } from '../model/course';
import { Student } from '../model/students';

export const COURSES_MOCK: Course[] = [
  {
    id: 1,
    name: 'Angular Fundamentals',
    description:
      'En este curso aprenderás a construir aplicaciones web con Angular. Angular se destaca por su enfoque en la modularización, lo que permite desarrollar aplicaciones de alto nivel de manera más fácil y rápida. Además, Angular ofrece una gran cantidad de herramientas y bibliotecas que te ayudarán a crear aplicaciones robustas y escalables.',
    beginDate: new Date('2024-01-01'),
    endDate: new Date('2024-06-30'),
    status: CourseStatus.STARTED,
  },
  {
    id: 2,
    name: 'TypeScript Advanced',
    description:
      'Domina TypeScript desde conceptos básicos hasta avanzados. Aprende tipado estático, genéricos, decoradores y las mejores prácticas para escribir código TypeScript robusto y mantenible.',
    beginDate: new Date('2024-02-01'),
    endDate: new Date('2024-07-31'),
    status: CourseStatus.STARTED,
  },
  {
    id: 3,
    name: 'RxJS Mastery',
    description:
      'Aprende programación reactiva con RxJS. Domina operadores, observables, subjects y cómo manejar flujos de datos asíncronos en aplicaciones Angular modernas.',
    beginDate: new Date('2024-03-01'),
    endDate: new Date('2024-08-31'),
    status: CourseStatus.SCHEDULED,
  },
];


export const STUDENTS_MOCK: Student[] = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com' },
  { id: 3, firstName: 'Bob', lastName: 'Johnson', email: 'bob.johnson@example.com' },
  { id: 4, firstName: 'Alice', lastName: 'Williams', email: 'alice.williams@example.com' },
  { id: 5, firstName: 'Charlie', lastName: 'Brown', email: 'charlie.brown@example.com' },
  { id: 6, firstName: 'Diana', lastName: 'Martinez', email: 'diana.martinez@example.com' },
  { id: 7, firstName: 'Matías', lastName: 'Villarruel', email: 'matias@example.com' },
  { id: 8, firstName: 'Lucía', lastName: 'Gómez', email: 'lucia@example.com' },
];

