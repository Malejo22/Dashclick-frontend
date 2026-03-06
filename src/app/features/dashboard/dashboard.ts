import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ThemeService } from '../../theme';
import { Subscription } from 'rxjs';
import { ApiService } from '../../core/services/api';
import { AuthService } from '../../auth/auth';
import { ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard{

  cards: { value: any; label: string }[] = [];


  constructor(private themeService: ThemeService, private api: ApiService, public auth: AuthService) {}
  

  canViewAdmin(): boolean {
  return this.auth.hasPermission('view_admin_panel');

}
get isAdmin(): boolean {
    return this.auth.hasPermission('view_admin_panel');
  }

  ngOnInit(): void {
    this.setCards();
  }

  private setCards() {
    if (this.isAdmin) {
      this.cards = [
        { value: 12, label: 'Proyectos Activos' },
        { value: 5, label: 'Usuarios Activos' },
        { value: 3, label: 'Pendientes' },
        { value: '92%', label: 'Productividad' }
      ];
    } else {
      this.cards = [
        { value: 4, label: 'Mis Proyectos' },
        { value: 2, label: 'Tareas Pendientes' },
        { value: '80%', label: 'Progreso' }
      ];
    }
  }

  recentActivity = [
  { title: 'Proyecto A actualizado', time: 'Hace 2 horas' },
  { title: 'Nuevo usuario registrado', time: 'Hace 5 horas' },
  { title: 'Tarea completada', time: 'Ayer' }
];
}
