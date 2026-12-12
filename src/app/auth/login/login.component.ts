import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
email='';
password='';
error = '';
isLoading!:boolean;

  constructor(private authservice:AuthService, private router:Router, private toast: ToastService){}

  ngOnInit(): void {
     this.isLoading = false;
  }
  login() {
    this.isLoading = true
    this.authservice.login(this.email, this.password ).subscribe({
      next: (res: any) => {

        const role = res.user.role;
        if (role === 'OWNER' || role === 'ADMIN') {
          this.router.navigate(['/dashboard']);
        } 

         else 
        if (role === 'ENGINEER') {
          this.router.navigate(['/farms']);

        }
        else {
          this.router.navigate(['/tasks']); 
        }

      },
      error: err => {
        this.isLoading = false;
        this.error = err.error?.message || 'Login failed';
        this.toast.error(this.error)

      }
    });
  }

}
