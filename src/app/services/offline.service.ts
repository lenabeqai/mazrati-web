import { Injectable, signal } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class OfflineService {
  isOnline = signal<boolean>(navigator.onLine);

  constructor(private swUpdate: SwUpdate) {
    // listen for online/offline events
    window.addEventListener('online', () => {
      this.isOnline.set(true);
      console.log('✅ Back online');
    });

    window.addEventListener('offline', () => {
      this.isOnline.set(false);
      console.log('❌ Gone offline');
    });

    // check for app updates
    if (swUpdate.isEnabled) {
      swUpdate.versionUpdates.pipe(
        filter((evt): evt is VersionReadyEvent => evt.type === 'VERSION_READY')
      ).subscribe(() => {
        if (confirm('تحديث جديد متاح. هل تريد تحديث التطبيق؟')) {
          window.location.reload();
        }
      });
    }
  }
}