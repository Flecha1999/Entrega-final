import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CoursesService } from '../../../core/services/courses/courses';
import { Course } from '../../../core/services/courses/model/course';
import { MatTableDataSource } from '@angular/material/table';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { StudentsService } from '../../../core/services/students/students';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

/** Interfaz extendida para mostrar información adicional en la tabla */
interface CourseWithStudents extends Course {
  enrolledStudents?: string;
  studentCount?: number;
}

/**
 * Componente para mostrar la lista de cursos en una tabla
 * Permite visualizar, crear, editar y eliminar cursos
 *
 * PERMISOS:
 * - Administrador: Puede crear, editar y eliminar cursos
 * - Usuario: Solo puede ver la lista
 */
@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.component.html',
  standalone: false,
  styleUrls: ['./courses-list.component.css']
})
export class CoursesListComponent implements OnInit, OnDestroy {
  /** Columnas que se mostrarán en la tabla de Material */
  displayedColumns: string[] = ['id', 'name', 'description', 'beginDate', 'endDate', 'status', 'students', 'actions'];

  /** DataSource de Material para manejar los datos de la tabla */
  dataSource = new MatTableDataSource<CourseWithStudents>([]);

  /** Subject para manejar la desuscripción automática cuando se destruye el componente */
  private destroy$ = new Subject<void>();

  /** Referencia al paginador de Material */
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /** Referencia al ordenador de Material */
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private coursesService: CoursesService,
    private authService: AuthService,
    private enrollmentService: EnrollmentService,
    private studentsService: StudentsService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta cuando el componente se inicializa
   */
  ngOnInit(): void {
    // Cargamos los cursos al iniciar el componente
    this.loadCourses();
  }

  /**
   * Carga todos los cursos desde el servicio
   * Actualiza el dataSource de la tabla con los datos obtenidos
   * Incluye información de estudiantes inscritos para cada curso
   */
  loadCourses(): void {
    forkJoin({
      courses: this.coursesService.getAll(),
      students: this.studentsService.getAll()
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe(({ courses, students }) => {
        // Enriquecemos cada curso con información de sus estudiantes
        const coursesWithStudents: CourseWithStudents[] = courses.map(course => {
          // Obtener las inscripciones de este curso
          let enrolledStudentsText = '';
          let studentCount = 0;

          this.enrollmentService.getStudentIdsByCourseId(course.id)
            .pipe(takeUntil(this.destroy$))
            .subscribe(studentIds => {
              studentCount = studentIds.length;
              const studentNames = studentIds
                .map(studentId => {
                  const student = students.find(s => s.id === studentId);
                  return student ? `${student.firstName} ${student.lastName}` : '';
                })
                .filter(name => name !== '');

              enrolledStudentsText = studentNames.join(', ') || 'Sin estudiantes';

              // Actualizar el curso en el dataSource
              const courseIndex = this.dataSource.data.findIndex(c => c.id === course.id);
              if (courseIndex !== -1) {
                this.dataSource.data[courseIndex].enrolledStudents = enrolledStudentsText;
                this.dataSource.data[courseIndex].studentCount = studentCount;
                // Forzar actualización de la tabla
                this.dataSource.data = [...this.dataSource.data];
              }
            });

          return {
            ...course,
            enrolledStudents: 'Cargando...',
            studentCount: 0
          };
        });

        this.dataSource.data = coursesWithStudents;

        // Configurar paginador y ordenamiento
        setTimeout(() => {
          if (this.paginator) this.dataSource.paginator = this.paginator;
          if (this.sort) this.dataSource.sort = this.sort;
        });
      });
  }

  /**
   * Aplica un filtro de búsqueda a la tabla
   * @param value - Texto a buscar
   */
  applyFilter(value: string): void {
    this.dataSource.filter = value.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  /**
   * Verifica si el usuario actual es administrador
   */
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  /**
   * Navega a la página de creación de un nuevo curso
   * SOLO ADMIN
   */
  createCourse(): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden crear cursos');
      return;
    }
    this.router.navigate(['/courses/new']);
  }

  /**
   * Navega a la página de detalle de un curso
   * Todos los usuarios pueden ver el detalle
   * @param course - El curso a visualizar
   */
  viewCourse(course: Course): void {
    this.router.navigate(['/courses', course.id]);
  }

  /**
   * Navega a la página de edición de un curso específico
   * SOLO ADMIN
   * @param course - El curso a editar
   */
  editCourse(course: Course): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden editar cursos');
      return;
    }
    this.router.navigate(['/courses/edit', course.id]);
  }

  /**
   * Elimina un curso después de confirmar con el usuario
   * SOLO ADMIN
   * Recarga la lista después de eliminar
   * @param id - ID del curso a eliminar
   */
  deleteCourse(id: number): void {
    if (!this.isAdmin()) {
      alert('Acceso denegado: Solo administradores pueden eliminar cursos');
      return;
    }

    // Mostramos un diálogo de confirmación nativo del navegador
    const confirmed = confirm('¿Está seguro de eliminar este curso?');
    if (!confirmed) return; // Si el usuario cancela, no hacemos nada

    // Eliminamos el curso usando el servicio
    this.coursesService.delete(id);

    // Recargamos la lista para reflejar los cambios
    this.loadCourses();
  }

  /**
   * Método del ciclo de vida de Angular
   * Se ejecuta cuando el componente se destruye
   * Limpia las suscripciones para evitar memory leaks
   */
  ngOnDestroy(): void {
    // Emitimos un valor para que todas las suscripciones con takeUntil se desuscriban
    this.destroy$.next();
    this.destroy$.complete();
  }
}
