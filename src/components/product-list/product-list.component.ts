import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="bi bi-box"></i> Liste des Produits</h2>
        <button 
          *ngIf="canAddProduct()" 
          class="btn btn-primary" 
          routerLink="/products/create">
          <i class="bi bi-plus-circle"></i> Nouveau Produit
        </button>
      </div>
      
      <div class="alert alert-success" *ngIf="successMessage">
        {{ successMessage }}
      </div>
      
      <div class="card fade-in">
        <div class="card-body">
          <div class="spinner-container" *ngIf="loading">
            <div class="spinner-border text-primary"></div>
          </div>
          
          <div class="table-responsive" *ngIf="!loading">
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Description</th>
                  <th>Prix Unitaire</th>
                  <th *ngIf="canManageProducts()">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let product of products" class="fade-in">
                  <td>{{ product.id }}</td>
                  <td>
                    <strong>{{ product.nom }}</strong>
                  </td>
                  <td>
                    <span class="text-muted">{{ product.description }}</span>
                  </td>
                  <td>
                    <span class="badge bg-success">{{ product.prixUnitaire | number:'1.0-0' }} F</span>
                  </td>
                  <td *ngIf="canManageProducts()">
                    <div class="btn-group-actions">
                      <button 
                        class="btn btn-outline-primary btn-sm" 
                        [routerLink]="['/products', product.id, 'edit']"
                        title="Modifier">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button 
                        class="btn btn-outline-danger btn-sm" 
                        (click)="deleteProduct(product)"
                        title="Supprimer">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr *ngIf="products.length === 0 && !loading">
                  <td [attr.colspan]="canManageProducts() ? 5 : 4" class="text-center text-muted py-4">
                    <i class="bi bi-inbox fs-1 d-block mb-2"></i>
                    Aucun produit trouvé
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <nav *ngIf="totalPages > 1" class="mt-3">
            <ul class="pagination justify-content-center">
              <li class="page-item" [class.disabled]="currentPage === 0">
                <button class="page-link" (click)="changePage(currentPage - 1)">
                  <i class="bi bi-chevron-left"></i>
                </button>
              </li>
              <li 
                *ngFor="let page of getPageNumbers()" 
                class="page-item" 
                [class.active]="page === currentPage">
                <button class="page-link" (click)="changePage(page)">
                  {{ page + 1 }}
                </button>
              </li>
              <li class="page-item" [class.disabled]="currentPage === totalPages - 1">
                <button class="page-link" (click)="changePage(currentPage + 1)">
                  <i class="bi bi-chevron-right"></i>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  successMessage = '';
  currentPage = 0;
  totalPages = 0;
  pageSize = 10;

  constructor(
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    
    // Simulation de données pour la démonstration
    this.simulateProducts();
  }

  simulateProducts(): void {
    this.products = [
      { id: 1, nom: 'Laptop Pro', description: 'Ordinateur portable haute performance', prixUnitaire: 129900 },
      { id: 2, nom: 'Smartphone X', description: 'Téléphone intelligent dernière génération', prixUnitaire: 89900 },
      { id: 3, nom: 'Tablet Plus', description: 'Tablette tactile 10 pouces', prixUnitaire: 449000 },
      { id: 4, nom: 'Casque Audio', description: 'Casque sans fil à réduction de bruit', prixUnitaire: 299990 },
      { id: 5, nom: 'Souris Gaming', description: 'Souris optique pour gamers', prixUnitaire: 79990 },
      {id:6, nom: 'cahier' , description: 'cahier exercice' , prixUnitaire: 500}
    ];
    this.totalPages = 1;
  }

  loadProducts(): void {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 500);
  }

  changePage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
    }
  }

  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  canAddProduct(): boolean {
    return this.authService.isClient() || this.authService.isManager();
  }

  canManageProducts(): boolean {
    return this.authService.isManager();
  }

  deleteProduct(product: Product): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le produit "${product.nom}" ?`)) {
      this.products = this.products.filter(p => p.id !== product.id);
      this.successMessage = `Le produit "${product.nom}" a été supprimé avec succès.`;
      setTimeout(() => this.successMessage = '', 3000);
    }
  }
}