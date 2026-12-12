import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { AdminDashboardComponent } from '../admin-dashboard/admin-dashboard.component';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AdminDashboardComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  constructor(public auth: AuthService){}
   stats = [
    { title: 'Farms', value: 3, icon: 'bi-tree' },
    { title: 'Trees', value: 120, icon: 'bi-flower1' },
    { title: 'Tasks Today', value: 10, icon: 'bi-list-check' },
    { title: 'Notifications', value: 5, icon: 'bi-bell' }
  ];

}
