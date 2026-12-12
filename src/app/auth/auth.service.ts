import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    role: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`//'http://localhost:3000/api/auth'

  private currentUserSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  // ---------- AUTH ACTIONS ----------

  getallusers(page:number, limit: number): Observable<any> {

    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.http.get<any>(`${this.apiUrl}/users`, {params});
  }

  getallusersNoPagination(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/allusers`);
  }

  updateUser(name: string, email: string, password: string,role:string, id:number): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, {name, email, password, role})

  }

   deleteUSer(id:number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`)
    }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(res => {
          this.setSession(res);
        })
      );
  }

  register(name: string, email: string, password: string,role:string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { name, email, password,role });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']).then(() => {
    window.location.reload(); // ← forces full clean state
  });
  }

  // ---------- TOKEN & USER ----------

  private setSession(res: LoginResponse) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this.currentUserSubject.next(res.user);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private getUserFromStorage(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ---------- ROLE HELPERS ----------

  isAdmin(): boolean {
    return this.getCurrentUser()?.role === 'ADMIN';
  }

  isOwner(): boolean {
    return this.getCurrentUser()?.role === 'OWNER';
  }

  isEngineer(): boolean {
    return this.getCurrentUser()?.role === 'ENGINEER';
  }

  isFarmer(): boolean {
    return this.getCurrentUser()?.role === 'FARMER';
  }

}
