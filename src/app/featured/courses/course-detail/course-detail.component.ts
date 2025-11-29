import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CoursesService } from '../../../core/services/courses/courses';
import { StudentsService } from '../../../core/services/students/students';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { Course } from '../../../core/services/courses/model/course';
import { Student } from '../../../core/services/courses/model/students';

/**
 * Componente para mostrar el detalle completo de un curso
 * Incluye información del curso y estudiantes inscritos
 */
@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  standalone: false,
  styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent implements OnInit, OnDestroy {
  course: Course | null = null;
  enrolledStudents: Student[] = [];
  loading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private coursesService: CoursesService,
    private studentsService: StudentsService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCourseDetail(+id);
    } else {
      this.router.navigate(['/courses']);
    }
  }

  /**
   * Carga la información completa del curso y sus estudiantes
   */
  loadCourseDetail(courseId: number): void {
    forkJoin({
      course: this.coursesService.getById(courseId),
      allStudents: this.studentsService.getAll(),
      studentIds: this.enrollmentService.getStudentIdsByCourseId(courseId)
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ course, allStudents, studentIds }) => {
          if (!course) {
            alert('Curso no encontrado');
            this.router.navigate(['/courses']);
            return;
          }

          this.course = course;
          this.enrolledStudents = allStudents.filter(student =>
            studentIds.includes(student.id)
          );
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando detalle del curso:', error);
          this.loading = false;
        }
      });
  }

  /**
   * Navega al formulario de edición del curso
   */
  editCourse(): void {
    if (this.course) {
      this.router.navigate(['/courses/edit', this.course.id]);
    }
  }

  /**
   * Navega a la lista de inscripciones
   */
  manageEnrollments(): void {
    this.router.navigate(['/enrollments']);
  }

  /**
   * Desinscribe a un estudiante del curso
   */
  unenrollStudent(studentId: number): void {
    if (!this.course) return;

    const confirmed = confirm('¿Está seguro de eliminar esta inscripción?');
    if (!confirmed) return;

    this.enrollmentService.unenroll(studentId, this.course.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        // Recargar la información
        this.loadCourseDetail(this.course!.id);
      });
  }

  /**
   * Regresa a la lista de cursos
   */
  goBack(): void {
    this.router.navigate(['/courses']);
  }

  /**
   * Obtiene la clase CSS para el status badge
   */
  getStatusClass(): string {
    return 'status-' + (this.course?.status || '').toLowerCase();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
