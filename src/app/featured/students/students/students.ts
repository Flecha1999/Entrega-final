import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Student } from '../../../core/services/courses/model/students';
import { MatTableDataSource } from '@angular/material/table';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { CoursesService } from '../../../core/services/courses/courses';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Store } from '@ngrx/store';
import { AppState } from '../../../core/store';
import * as StudentsActions from '../../../core/store/students/students.actions';
import * as StudentsSelectors from '../../../core/store/students/students.selectors';

/** Interfaz extendida para mostrar información adicional en la tabla */
interface StudentWithCourses extends Student {
  enrolledCourses?: string;
  courseCount?: number;
}

/**
 * Componente para mostrar la lista de estudiantes en una tabla
 * Permite visualizar, crear, editar y eliminar estudiantes
 *
 * PERMISOS:
 * - Administrador: Puede crear, editar y eliminar estudiantes
 * - Usuario: Solo puede ver la lista y gestionar inscripciones
 *
 * NGRX: Este componente usa NgRx para state management
 * - Dispatch acciones para cargar y eliminar estudiantes
 * - Selecciona datos del store usando selectores
 */
@Component({
  selector: 'app-students',
  templateUrl: './students.html',
  standalone: false,
  styleUrls: ['./students.css']
})

export class Students implements OnInit, OnDestroy {
  /** Columnas que se mostrarán en la tabla de Material */
  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email', 'courses', 'actions'];

  /** DataSource de Material para manejar los datos de la tabla */
  dataSource = new MatTableDataSource<StudentWithCourses>([]);

  /** Subject para manejar la desuscripción automática cuando se destruye el componente */
  private destroy$ = new Subject<void>();

  /** Referencia al paginador de Material */
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /** Referencia al ordenador de Material */
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private store: Store<AppState>,
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private coursesService: CoursesService,
    private router: Router
  ) {}

  /** Observable del estado de loading desde NgRx */
  get loading$() {
    return this.store.select(StudentsSelectors.selectStudentsLoading);
  }

  /** Observable de error desde NgRx */
  get error$() {
    return this.store.select(StudentsSelectors.selectStudentsError);
  }

  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta cuando el componente se inicializa
   */
  ngOnInit(): void {
    // Dispatch acción para cargar estudiantes
    this.store.dispatch(StudentsActions.loadStudents());

    // Suscribirse a los estudiantes del store
    this.loadStudents();
  }

  /**
   * Carga estudiantes desde el NgRx store
   * Enriquece con información de cursos inscritos
   */
  loadStudents(): void {
    // Seleccionar estudiantes del store
    this.store.select(StudentsSelectors.selectAllStudents)
      .pipe(takeUntil(this.destroy$))
      .subscribe(students => {
        if (students.length === 0) return;

        // Cargar cursos para enriquecer la información
        this.coursesService.getAll()
          .pipe(takeUntil(this.destroy$))
          .subscribe(courses => {
            // Enriquecemos cada estudiante con información de sus cursos
            const studentsWithCourses: StudentWithCourses[] = students.map(student => {
              // Obtener las inscripciones de este estudiante
              let enrolledCoursesText = '';
              let courseCount = 0;

              this.enrollmentService.getCourseIdsByStudentId(student.id)
                .pipe(takeUntil(this.destroy$))
                .subscribe(courseIds => {
                  courseCount = courseIds.length;
                  const courseNames = courseIds
                    .map(courseId => {
                      const course = courses.find(c => c.id === courseId);
                      return course ? course.name : '';
                    })
                    .filter(name => name !== '');

                  enrolledCoursesText = courseNames.join(', ') || 'Sin cursos';

                  // Actualizar el estudiante en el dataSource
                  const studentIndex = this.dataSource.data.findIndex(s => s.id === student.id);
                  if (studentIndex !== -1) {
                    this.dataSource.data[studentIndex].enrolledCourses = enrolledCoursesText;
                    this.dataSource.data[studentIndex].courseCount = courseCount;
                    // Forzar actualización de la tabla
                    this.dataSource.data = [...this.dataSource.data];
                  }
                });

              return {
                ...student,
                enrolledCourses: 'Cargando...',
                courseCount: 0
              };
            });

            this.dataSource.data = studentsWithCourses;

            // Configurar paginador y ordenamiento
            setTimeout(() => {
              if (this.paginator) this.dataSource.paginator = this.paginator;
              if (this.sort) this.dataSource.sort = this.sort;
            });
          });
      });
  }

  /**
   * Verifica si el usuario actual es administrador
   */
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  /**
   * Navega a la página de creación de un nuevo estudiante
   * SOLO ADMIN
   */
  createStudent(): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden crear estudiantes');
      return;
    }
    this.router.navigate(['/students/new']);
  }

  /**
   * Navega a la página de detalle de un estudiante
   * Todos los usuarios pueden ver el detalle
   * @param student - El estudiante a visualizar
   */
  viewStudent(student: Student): void {
    this.router.navigate(['/students', student.id]);
  }

  /**
   * Navega a la página de edición de un estudiante específico
   * SOLO ADMIN
   * @param student - El estudiante a editar
   */
  editStudent(student: Student): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden editar estudiantes');
      return;
    }
    this.router.navigate(['/students/edit', student.id]);
  }

  /**
   * Elimina un estudiante después de confirmar con el usuario
   * SOLO ADMIN - Usa NgRx para gestionar el estado
   * @param id - ID del estudiante a eliminar
   */
  deleteStudent(id: number): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden eliminar estudiantes');
      return;
    }

    // Mostramos un diálogo de confirmación nativo del navegador
    const ok = confirm('¿Está seguro de eliminar este alumno?');
    if (!ok) return;

    // Dispatch acción de eliminación a NgRx
    this.store.dispatch(StudentsActions.deleteStudent({ id }));
  }

  /**
   * Aplica un filtro de búsqueda a la tabla
   * Material Table maneja automáticamente el filtrado
   * @param value - Texto a buscar en la tabla
   */
  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta cuando el componente se destruye
   * Limpia las suscripciones para evitar memory leaks
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
