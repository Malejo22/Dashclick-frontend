import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../theme';
import { CommonModule } from '@angular/common';
import { GlobalLoader } from '../../core/components/global-loader/global-loader';
import { AuthService } from '../../auth/auth';
import { MatMenuModule } from '@angular/material/menu';


@Component({
  
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,  
    RouterOutlet,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    GlobalLoader,
    RouterLink,
    MatMenuModule,
    RouterLinkActive

  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
  
})
export class Layout {

  collapsed = false;
  role: 'admin' | 'user' | null = null;

  constructor(public themeService: ThemeService, public auth: AuthService, private router: Router) {}

  logout() {
  this.auth.logout();
  this.router.navigateByUrl('/login', { replaceUrl: true });
}
  toggleSidebar() {
    this.collapsed = !this.collapsed;
  }
menuItems: any[] = [];
user: any;
ngOnInit(): void {

  this.user = this.auth.getUser();
  this.role = this.auth.getRole();
  
}
  
}





