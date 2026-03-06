import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideAnimations } from '@angular/platform-browser/animations';
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-theme');
}
bootstrapApplication(App, {
  providers: [
    provideAnimations()
  ]
});

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
  
