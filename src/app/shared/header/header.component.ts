import { Component, OnInit, OnDestroy, ViewEncapsulation } from '@angular/core';
import { CommonModule, CurrencyPipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, Subscription, interval } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { PageTitleService } from '../page-title.service';
import { NotificationService } from '../../notifications/notification.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslationService } from '../../services/translation.service';
import { LangService } from '../../services/lang.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, SlicePipe ,UpperCasePipe, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl:'./header.component.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  userName = '';
  userRole = '';
  userInitials = '';
  notificationCount = 0;
  title:string = '';
  unreadCount: number = 0;
 currentlang: string = '';

  private subs = new Subscription();

  constructor(
    private auth: AuthService,
    private pageTitle: PageTitleService,
    private notiservice: NotificationService,
    public lang: LangService
  
  ) {

   
  }
  

  ngOnInit() {

    if(this.lang.getCurrentLang() === 'ar')
      this.currentlang = "En"

    else
      this.currentlang = "عربي"


    this.auth.currentUser$.subscribe(user =>{
    this.userName = user.name;
    this.userRole = user.role;
    this.userInitials = user.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase();

    })

       this.pageTitle.title$.subscribe( res => {
        this.title = res;
       })

    this.notiservice.unreadCount$.subscribe(res => {
      this.unreadCount = res;
    })

/*
    // Poll for new notifications every 30 seconds
    this.subs.add(
      this.notifService.getUnreadCount().subscribe(count => {
        this.notificationCount = count;
      })
    );*/
  }

  get badgeLabel(): string {
    return this.notificationCount > 9 ? '9+' : String(this.notificationCount);
  }

  Changelang(){
    if(this.lang.getCurrentLang() === 'ar')
    {
      this.lang.switchLang("en")
      this.currentlang = "عربي"
    }
    else
    {
      this.lang.switchLang("ar")
          this.currentlang = "En"

    }
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}