import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Student } from '../../services/courses/model/students';
import * as StudentsActions from './students.actions';

/**
 * Estado de Students usando Entity Adapter
 *
 * ENTITY ADAPTER:
 * - Proporciona métodos helper para manipular colecciones
 * - Normaliza los datos (evita duplicados)
 * - Proporciona selectores optimizados
 */

export interface StudentsState extends EntityState<Student> {
  loading: boolean;
  error: string | null;
  selectedStudentId: number | null;
}

// Adapter para manejar la colección de estudiantes
export const adapter: EntityAdapter<Student> = createEntityAdapter<Student>({
  selectId: (student: Student) => student.id,
  sortComparer: false // No ordenar automáticamente
});

// Estado inicial
export const initialState: StudentsState = adapter.getInitialState({
  loading: false,
  error: null,
  selectedStudentId: null
});

/**
 * Reducer de Students
 *
 * NOTA: Los reducers DEBEN ser funciones puras
 * - No modifican el estado directamente
 * - Siempre retornan un nuevo objeto de estado
 */
export const studentsReducer = createReducer(
  initialState,

  // Load Students
  on(StudentsActions.loadStudents, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(StudentsActions.loadStudentsSuccess, (state, { students }) =>
    adapter.setAll(students, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(StudentsActions.loadStudentsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Create Student
  on(StudentsActions.createStudent, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(StudentsActions.createStudentSuccess, (state, { student }) =>
    adapter.addOne(student, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(StudentsActions.createStudentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Update Student
  on(StudentsActions.updateStudent, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(StudentsActions.updateStudentSuccess, (state, { student }) =>
    adapter.updateOne(
      { id: student.id, changes: student },
      {
        ...state,
        loading: false,
        error: null
      }
    )
  ),

  on(StudentsActions.updateStudentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Delete Student
  on(StudentsActions.deleteStudent, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(StudentsActions.deleteStudentSuccess, (state, { id }) =>
    adapter.removeOne(id, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(StudentsActions.deleteStudentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Load Student By Id
  on(StudentsActions.loadStudentById, (state, { id }) => ({
    ...state,
    loading: true,
    error: null,
    selectedStudentId: id
  })),

  on(StudentsActions.loadStudentByIdSuccess, (state, { student }) =>
    adapter.upsertOne(student, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(StudentsActions.loadStudentByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);

// Selectores de entity adapter
export const {
  selectIds,
  selectEntities,
  selectAll,
  selectTotal
} = adapter.getSelectors();
