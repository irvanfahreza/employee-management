import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Icon, IconName } from '../../shared/components/icon/icon';

interface MenuItem {
  label: string;
  path: string;
  icon: IconName;
}

@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Avatar, Icon],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly username = computed(() => this.authService.username() ?? '');

  protected readonly menuItems: MenuItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { label: 'Employee List', path: '/employees', icon: 'users' },
  ];

  protected logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}