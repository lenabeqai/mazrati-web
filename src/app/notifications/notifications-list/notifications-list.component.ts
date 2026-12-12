import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../notification.service';
import { ToastService } from '../../services/toast.service';
import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';
import { PageTitleService } from '../../shared/page-title.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-notifications-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, SlicePipe, TranslateModule],
  templateUrl: './notifications-list.component.html',
  styleUrl: './notifications-list.component.css'
})
export class NotificationsListComponent implements OnInit {

  notifications!: any[];
  isLoading!:boolean;

  constructor(private notiservice: NotificationService, private toast: ToastService, private auth:AuthService, private router:Router, private pagetitle: PageTitleService, private translate:TranslateService, public lang: LangService){}


  ngOnInit(): void {

    this.isLoading = true;

     //  this.notiservice.getMyNotifications();
       this.notiservice.notifications$.subscribe( data => {
          this.notifications = data;
          this.isLoading = false
       })

    this.setPageTitle();

    this.translate.onLangChange.subscribe(() => {
      this.setPageTitle();
    });


  }

      setPageTitle() {
    this.translate.get('titles.NotificationsList').subscribe(title => {
      this.pagetitle.setTitle(title);
    });
  }

  notificationClick(notification:any){

    if(this.auth.isFarmer()){
        this.router.navigate(['/tasks'])
    }
    else
    {
      const farmId = notification.title.substring(notification.title.indexOf(',')+1,notification.title.indexOf('_'))
      const taskId = notification.title.substring(0, notification.title.indexOf(','))
     
       this.router.navigate(['/farms',farmId,'tasks', taskId, 'taskdetails'])
      
    }

    this.notiservice.markAsRead(notification.id);
  }


}
