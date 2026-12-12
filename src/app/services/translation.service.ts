import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private langSubject = new BehaviorSubject<string>('ar');
  lang$ = this.langSubject.asObservable();

  translations: any = {
    ar: {
      dashboard: 'لوحة التحكم',
      farms: 'المزارع',
      notifications: 'الإشعارات',
      users: 'المستخدمون',
      logout: 'تسجيل الخروج',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      add: 'إضافة',
      search: 'بحث',
      loading: 'جاري التحميل...',
      noData: 'لا توجد بيانات',
      noNotifications: 'لا توجد إشعارات',
    },
    en: {
      dashboard: 'Dashboard',
      farms: 'Farms',
      notifications: 'Notifications',
      users: 'Users',
      logout: 'Logout',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      search: 'Search',
      loading: 'Loading...',
      noData: 'No data found',
      noNotifications: 'No notifications yet',
    }
  };

  get(key: string): string {
    const lang = this.langSubject.value;
    return this.translations[lang][key] || key;
  }

  setLang(lang: string) {
    this.langSubject.next(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
}
