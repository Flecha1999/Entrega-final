import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EnrollmentService } from '../../../core/services/enrollment/enrollment.service';
import { EnrollmentWithDetails } from '../../../core/models/enrollment.model';
import { AuthService } from '../../../core/services/auth/auth.service';

/**
 * Componente para mostrar la lista de todas las inscripciones
 * Permite visualizar y eliminar inscripciones
 *
 * PERMISOS:
 * - Administrador: Puede ver y eliminar inscripciones
 * - Usuario: Puede ver y eliminar inscripciones
 */
@Component({
  selector: 'app-enrollments-list',
  templateUrl: './enrollments-list.component.html',
  standalone: false,
  styleUrls: ['./enrollments-list.component.css']
})
export class EnrollmentsListComponent implements OnInit, OnDestroy {
  /** Columnas que se mostrarán en la tabla */
  displayedColumns: string[] = ['id', 'studentName', 'studentEmail', 'courseName', 'enrollmentDate', 'actions'];

  /** DataSource para la tabla de Material */
  dataSource = new MatTableDataSource<EnrollmentWithDetails>([]);

  /** Subject para manejar la desuscripción */
  private destroy$ = new Subject<void>();

  constructor(
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEnrollments();
  }

  /**
   * Carga todas las inscripciones con detalles completos
   */
  loadEnrollments(): void {
    this.enrollmentService.getAllWithDetails()
      .pipe(takeUntil(this.destroy$))
      .subscribe(enrollments => {
        this.dataSource.data = enrollments;
      });
  }

  /**
   * Navega al formulario para crear una nueva inscripción
   */
  createEnrollment(): void {
    this.router.navigate(['/enrollments/new']);
  }

  /**
   * Elimina una inscripción después de confirmar
   * Todos los usuarios autenticados pueden eliminar inscripciones
   */
  deleteEnrollment(id: number): void {
    const confirmed = confirm('¿Está seguro de eliminar esta inscripción?');
    if (!confirmed) return;

    this.enrollmentService.delete(id).subscribe(() => {
      this.loadEnrollments();
    });
  }

  /**
   * Aplica un filtro de búsqueda a la tabla
   */
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
