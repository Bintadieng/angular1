import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div class="container">
        <a class="navbar-brand" routerLink="/">
          <i class="bi bi-shop"></i>
          {{ appName }}
        </a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/products" routerLinkActive="active">
                <i class="bi bi-box"></i> Produits
              </a>
            </li>
            <li class="nav-item" *ngIf="isManager()">
              <a class="nav-link" routerLink="/products/create" routerLinkActive="active">
                <i class="bi bi-plus-circle"></i> Nouveau Produit
              </a>
            </li>
          </ul>
          
          <ul class="navbar-nav" *ngIf="currentUser$ | async as user; else loginButton">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                <i class="bi bi-person-circle"></i>
                {{ user.username }}
                <span class="badge bg-secondary ms-1" *ngFor="let role of user.roles">
                  {{ role.name }}
                </span>
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" (click)="logout()">
                  <i class="bi bi-box-arrow-right"></i> Déconnexion
                </a></li>
              </ul>
            </li>
          </ul>
          
          <ng-template #loginButton>
            <ul class="navbar-nav">
              <li class="nav-item">
                <a class="nav-link" routerLink="/login">
                  <i class="bi bi-box-arrow-in-right"></i> Connexion
                </a>
              </li>
            </ul>
          </ng-template>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  currentUser$ = this.authService.currentUser$;
  appName = 'Boutique Manager';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  isManager(): boolean {
    return this.authService.isManager();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}