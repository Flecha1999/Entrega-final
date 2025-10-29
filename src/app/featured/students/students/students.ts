import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { StudentsService } from '../../../core/services/students/students';
import { Student } from '../../../core/services/courses/model/students';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription } from 'rxjs';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-students',
  templateUrl: './students.html',
  standalone: false,
  styleUrls: ['./students.css']
})

export class Students implements OnInit, OnDestroy {
  // columnas que aparecen en la tabla (coincide con tu HTML)
  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email', 'actions'];

  // usamos MatTableDataSource para poder paginar y ordenar fácilmente
  dataSource = new MatTableDataSource<Student>([]);

  // para limpiar la suscripción al servicio
  private sub = new Subscription();

  // si después querés paginador/orden, descomentar y agregar MatPaginator/MatSort en el módulo
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private studentsService: StudentsService) {}

  ngOnInit(): void {
    // nos suscribimos al servicio para traer los datos
    const s = this.studentsService.getAll().subscribe(students => {
      // asignamos los datos al dataSource
      this.dataSource.data = students;
      // si vas a usar paginator/sort, asignalos acá (si existen en el DOM)
      setTimeout(() => {
        if (this.paginator) this.dataSource.paginator = this.paginator;
        if (this.sort) this.dataSource.sort = this.sort;
      });
    });

    this.sub.add(s);
  }

  // Método para borrar con confirmación simple
  deleteStudent(id: number): void {
    const ok = confirm('¿Confirmás que querés eliminar este alumno?');
    if (!ok) return;

    // Llamamos al servicio para borrar (actualiza el array interno del servicio)
    this.studentsService.delete(id);

    // También actualizamos la vista local (dataSource)
    this.dataSource.data = this.dataSource.data.filter(s => s.id !== id);
  }

  // utilidad para aplicar filtro si añadís un input de búsqueda
  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
