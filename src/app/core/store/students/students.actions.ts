import { createAction, props } from '@ngrx/store';
import { Student } from '../../services/courses/model/students';

/**
 * Acciones de NgRx para Students
 *
 * PATRÓN:
 * - [Source] Event Description
 * - Usar createAction para definir acciones tipadas
 * - Usar props para pasar datos a las acciones
 */

// Cargar todos los estudiantes
export const loadStudents = createAction(
  '[Students List] Load Students'
);

export const loadStudentsSuccess = createAction(
  '[Students API] Load Students Success',
  props<{ students: Student[] }>()
);

export const loadStudentsFailure = createAction(
  '[Students API] Load Students Failure',
  props<{ error: string }>()
);

// Crear un estudiante
export const createStudent = createAction(
  '[Students Form] Create Student',
  props<{ student: Omit<Student, 'id'> }>()
);

export const createStudentSuccess = createAction(
  '[Students API] Create Student Success',
  props<{ student: Student }>()
);

export const createStudentFailure = createAction(
  '[Students API] Create Student Failure',
  props<{ error: string }>()
);

// Actualizar un estudiante
export const updateStudent = createAction(
  '[Students Form] Update Student',
  props<{ id: number; student: Partial<Student> }>()
);

export const updateStudentSuccess = createAction(
  '[Students API] Update Student Success',
  props<{ student: Student }>()
);

export const updateStudentFailure = createAction(
  '[Students API] Update Student Failure',
  props<{ error: string }>()
);

// Eliminar un estudiante
export const deleteStudent = createAction(
  '[Students List] Delete Student',
  props<{ id: number }>()
);

export const deleteStudentSuccess = createAction(
  '[Students API] Delete Student Success',
  props<{ id: number }>()
);

export const deleteStudentFailure = createAction(
  '[Students API] Delete Student Failure',
  props<{ error: string }>()
);

// Cargar un estudiante por ID
export const loadStudentById = createAction(
  '[Students Detail] Load Student By Id',
  props<{ id: number }>()
);

export const loadStudentByIdSuccess = createAction(
  '[Students API] Load Student By Id Success',
  props<{ student: Student }>()
);

export const loadStudentByIdFailure = createAction(
  '[Students API] Load Student By Id Failure',
  props<{ error: string }>()
);
