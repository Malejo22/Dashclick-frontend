import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private platformId = inject(PLATFORM_ID);
  private darkMode = false;

  private themeSubject = new BehaviorSubject<boolean>(false);
  theme$ = this.themeSubject.asObservable();

  constructor() {
    this.loadTheme();
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;

    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.toggle('dark-theme', this.darkMode);
      localStorage.setItem('darkMode', this.darkMode.toString());
    }

    this.themeSubject.next(this.darkMode);
  }

  loadTheme() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('darkMode');
      this.darkMode = saved === 'true';

      if (this.darkMode) {
        document.body.classList.add('dark-theme');
      }

      this.themeSubject.next(this.darkMode);
    }
  }

  isDark() {
    return this.darkMode;
  }

  initTheme() {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
}
}