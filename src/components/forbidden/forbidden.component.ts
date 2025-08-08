import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center">
          <div class="fade-in">
            <i class="bi bi-shield-x text-danger" style="font-size: 4rem;"></i>
            <h1 class="mt-3">403</h1>
            <h3 class="text-muted">Accès interdit</h3>
            <p class="mt-3">
              Vous n'avez pas les autorisations nécessaires pour accéder à cette page.
            </p>
            <button class="btn btn-primary mt-3" routerLink="/products">
              <i class="bi bi-box"></i>
              Voir les produits
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ForbiddenComponent {}