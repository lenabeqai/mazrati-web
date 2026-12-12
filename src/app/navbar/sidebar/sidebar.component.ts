import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { NgIf } from '@angular/common';
import { RouterLinkActive, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgIf, RouterModule, TranslateModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

 
@Input() collapsed = false;
@Output() toggle = new EventEmitter<boolean>();


  constructor(public auth: AuthService) {}

toggleSidebar() {
  this.collapsed = !this.collapsed;
  this.toggle.emit(this.collapsed);
}
  

  logout() {
    this.auth.logout();
    location.href = '/login';
  }
}
