import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StudentsState, selectAll, selectEntities } from './students.reducer';

/**
 * Selectores de Students
 *
 * SELECTORES:
 * - Funciones puras que extraen datos del store
 * - Se memorizan automáticamente (no recalculan si el estado no cambió)
 * - Composables: se pueden combinar para crear selectores más complejos
 */

// Selector de feature - selecciona el estado completo de students
export const selectStudentsState = createFeatureSelector<StudentsState>('students');

// Selectores básicos usando entity adapter
export const selectAllStudents = createSelector(
  selectStudentsState,
  selectAll
);

export const selectStudentsEntities = createSelector(
  selectStudentsState,
  selectEntities
);

// Selector de loading
export const selectStudentsLoading = createSelector(
  selectStudentsState,
  (state: StudentsState) => state.loading
);

// Selector de error
export const selectStudentsError = createSelector(
  selectStudentsState,
  (state: StudentsState) => state.error
);

// Selector del estudiante seleccionado
export const selectSelectedStudentId = createSelector(
  selectStudentsState,
  (state: StudentsState) => state.selectedStudentId
);

// Selector del estudiante seleccionado (objeto completo)
export const selectSelectedStudent = createSelector(
  selectStudentsEntities,
  selectSelectedStudentId,
  (entities, selectedId) => selectedId ? entities[selectedId] : null
);

// Selector de total de estudiantes
export const selectStudentsTotal = createSelector(
  selectAllStudents,
  students => students.length
);

// Selector de estudiante por ID
export const selectStudentById = (id: number) => createSelector(
  selectStudentsEntities,
  entities => entities[id]
);

// Selector de estudiantes ordenados por nombre
export const selectStudentsOrderedByName = createSelector(
  selectAllStudents,
  students => {
    return [...students].sort((a, b) =>
      `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`)
    );
  }
);
