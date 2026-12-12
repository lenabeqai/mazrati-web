import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth/auth.service';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = environment.apiUrl; //'http://localhost:3000/api'//'https://farmtrackers.net/api';

  constructor(private http: HttpClient, private auth:AuthService) {}

  getAdminDashboard() {
    return this.http.get<any>(`${this.apiUrl}/dashboard/admin`);
  }

  getOwnerDashboard() {
    const user = this.auth.getCurrentUser()
    return this.http.get<any>(`${this.apiUrl}/dashboard/owner/${user.id}`);
  }
}