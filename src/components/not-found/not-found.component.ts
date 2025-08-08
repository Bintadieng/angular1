import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center">
          <div class="fade-in">
            <i class="bi bi-exclamation-triangle-fill text-warning" style="font-size: 4rem;"></i>
            <h1 class="mt-3">404</h1>
            <h3 class="text-muted">Page introuvable</h3>
            <p class="mt-3">
              La page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            <button class="btn btn-primary mt-3" routerLink="/">
              <i class="bi bi-house"></i>
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class NotFoundComponent {}