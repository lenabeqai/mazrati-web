import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NotificationService } from '../../notifications/notification.service';
import { AuthService } from '../../auth/auth.service';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-mobile-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './mobile-nav.component.html',
  styleUrl: './mobile-nav.component.css'
})
export class MobileNavComponent implements OnInit {
  unreadCount = 0;

  tabs = [
    { label: 'Dashboard', icon: 'bi bi-grid',        route: '/dashboard' },
    { label: 'Fields',    icon: 'bi bi-house',        route: '/fields'    },
    { label: 'Alerts',    icon: 'bi bi-bell',         route: '/notifications', badge: true },
    { label: 'Users',     icon: 'bi bi-people',       route: '/users'     },
  ];

  constructor(
    public router: Router,
    private notifService: NotificationService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    
     this.notifService.unreadCount$.subscribe(res => {
      this.unreadCount = res;
     })
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  logout() {
  this.auth.logout();
}
}
