import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { studentsReducer, StudentsState } from './students/students.reducer';

/**
 * Estado raíz de la aplicación
 *
 * Aquí se combinan todos los estados de los diferentes features
 */
export interface AppState {
  students: StudentsState;
  // Aquí se agregarían otros features como:
  // courses: CoursesState;
  // enrollments: EnrollmentsState;
}

/**
 * Reducers raíz
 *
 * Mapea cada feature a su reducer correspondiente
 */
export const reducers: ActionReducerMap<AppState> = {
  students: studentsReducer
};

/**
 * Meta-reducers
 *
 * Funciones que envuelven a los reducers para agregar funcionalidad extra
 * Ejemplo: logging, reset on logout, etc.
 */
export const metaReducers: MetaReducer<AppState>[] = [];

/**
 * Exports para facilitar importaciones
 */
export * from './students';
