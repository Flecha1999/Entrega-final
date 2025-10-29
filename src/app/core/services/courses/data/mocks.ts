import { Course, CourseStatus } from '../model/course';
import { Student } from '../model/students';

export const COURSES_MOCK: Course[] = [
 {
    id: 1,
    name: 'Angular',
    description:
      'En este curso aprenderás a construir aplicaciones web con Angular. Angular se destaca por su enfoque en la modularización, lo que permite desarrollar aplicaciones de alto nivel de manera más fácil y rápida. Además, Angular ofrece una gran cantidad de herramientas y bibliotecas que te ayudarán a crear aplicaciones robustas y escalables.',
    beginDate: new Date('2022-01-01'),
    endDate: new Date('2022-12-31'),
    status: CourseStatus.SCHEDULED,
  },
  {
    id: 2,
    name: 'React',
    description:
      'React es una biblioteca de JavaScript para construir interfaces de usuario. Es mantenida por Facebook y una comunidad de desarrolladores individuales y empresas. React se puede utilizar como base en el desarrollo de aplicaciones de página única o móviles.',
    beginDate: new Date('2022-01-01'),
    endDate: new Date('2022-12-31'),
    status: CourseStatus.STARTED,
  },
];


export const STUDENTS_MOCK: Student[] = [
  { id: 1, firstName: 'Matías', lastName: 'Villarruel', email: 'matias@example.com', courseId: 1 },
  { id: 2, firstName: 'Lucía', lastName: 'Gómez', email: 'lucia@example.com', courseId: 2 },
];

