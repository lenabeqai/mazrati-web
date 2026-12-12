import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LangService {
  constructor(private translate: TranslateService) {}

  initLang() {
    const saved = localStorage.getItem('lang') || 'ar';
    this.switchLang(saved);
  }

  switchLang(lang: string) {
    this.translate.use(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);

      // switch bootstrap stylesheet
  const link = document.getElementById('bootstrap-css') as HTMLLinkElement;
  if (link) {
    link.href = lang === 'ar'
      ? '/css/bootstrap.rtl.min.css'
      : '/css/bootstrap.min.css';
  }
  }

  getCurrentLang(): string {
    return localStorage.getItem('lang') || 'ar';
  }

  isArabic(): boolean {
    return this.getCurrentLang() === 'ar';
  }
}
