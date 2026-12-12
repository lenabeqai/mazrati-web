import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Observable, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = `${environment.apiUrl}/notifications`;//'http://localhost:3000/api/notifications'//'https://farmtrackers.net/api/notifications';

  private notificationsSubject = new BehaviorSubject<any[]>([]);
  notifications$ = this.notificationsSubject.asObservable();

  private unreadCountSubject = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCountSubject.asObservable();

  private pollSub: any;

private isPolling = false;

  constructor(private http: HttpClient) {}

  // call after login
  startPolling() {

    if (this.isPolling) return; // ← already running, don't start again
  this.isPolling = true;

    this.getMyNotifications();

    this.pollSub = interval(30000).pipe(
      switchMap(() => this.http.get<any[]>(`${this.apiUrl}/mynotifications`))
    ).subscribe(notifications => {
      this.notificationsSubject.next(notifications);
      this.updateUnreadCount(notifications);
    });
  }

  // call on logout
  stopPolling() {
      this.isPolling = false;
    this.pollSub?.unsubscribe();
    this.notificationsSubject.next([]);
    this.unreadCountSubject.next(0);
  }

  getMyNotifications() {
    this.http.get<any[]>(`${this.apiUrl}/mynotifications`).subscribe(notifications => {
      this.notificationsSubject.next(notifications);
      this.updateUnreadCount(notifications);
    });
  }

  getUnreadCount() {
    this.http.get<{ count: number }>(`${this.apiUrl}/unread-count`)
      .subscribe(res => this.unreadCountSubject.next(res.count));
  }

  markAsRead(id: number) {
    return this.http.patch(`${this.apiUrl}/${id}/read`, {}).subscribe(() => {
      const updated = this.notificationsSubject.value.map(n =>
        n.id === id ? { ...n, is_read: true } : n
      );
      this.notificationsSubject.next(updated);
      this.updateUnreadCount(updated);
    });
  }

  markAllAsRead() {
    return this.http.patch(`${this.apiUrl}/mark-all-read`, {}).subscribe(() => {
      const updated = this.notificationsSubject.value.map(n =>
        ({ ...n, is_read: true })
      );
      this.notificationsSubject.next(updated);
      this.unreadCountSubject.next(0);
    });
  }

  private updateUnreadCount(notifications: any[]) {
    const count = notifications.filter(n => !n.is_read).length;
    this.unreadCountSubject.next(count);
  }
}
