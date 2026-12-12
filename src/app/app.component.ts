import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './navbar/sidebar/sidebar.component';
import { CommonModule, registerLocaleData } from '@angular/common';
import { AuthService } from './auth/auth.service';
import { HeaderComponent } from './shared/header/header.component';
import { NotificationService } from './notifications/notification.service';
import { MobileNavComponent } from './navbar/mobile-nav/mobile-nav.component';
import { distinctUntilChanged, take } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from './services/lang.service';
import localeAr from '@angular/common/locales/ar';
import { OfflineService } from './services/offline.service';


registerLocaleData(localeAr);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, CommonModule, HeaderComponent, MobileNavComponent, TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'mazrati';
 isCollapsed = false;
 
  constructor(public auth: AuthService,
     private notifService: NotificationService,
      private translate: TranslateService, 
      private lang:LangService,
      public offlineService: OfflineService
    )
  {

     /*this.translate.use('ar');
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
*/
   this.lang.initLang(); // restores saved language on startup
  }

   onToggle(state: boolean) {
    this.isCollapsed = state;
  }

   ngOnInit() {
    this.auth.currentUser$.pipe(
    distinctUntilChanged((a, b) => !!a === !!b) // only reacts when login state changes
  ).subscribe(user =>  {
      if (user) {
        this.notifService.startPolling(); // ← start when logged in
      } else {
        this.notifService.stopPolling();  // ← stop when logged out
      }
    });
  }
}
