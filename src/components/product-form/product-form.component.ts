import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
          <div class="card fade-in">
            <div class="card-header">
              <h4 class="mb-0">
                <i class="bi bi-box"></i>
                {{ isEdit ? 'Modifier' : 'Nouveau' }} Produit
              </h4>
            </div>
            <div class="card-body">
              <div class="alert alert-danger" *ngIf="error">
                {{ error }}
              </div>
              
              <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Nom du produit *</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    formControlName="nom"
                    [class.is-invalid]="productForm.get('nom')?.invalid && productForm.get('nom')?.touched"
                    placeholder="Saisissez le nom du produit">
                  <div class="invalid-feedback" *ngIf="productForm.get('nom')?.invalid && productForm.get('nom')?.touched">
                    <div *ngIf="productForm.get('nom')?.errors?.['required']">
                      Le nom du produit est requis
                    </div>
                    <div *ngIf="productForm.get('nom')?.errors?.['minlength']">
                      Le nom doit contenir au moins 2 caractères
                    </div>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Description *</label>
                  <textarea 
                    class="form-control" 
                    rows="3"
                    formControlName="description"
                    [class.is-invalid]="productForm.get('description')?.invalid && productForm.get('description')?.touched"
                    placeholder="Décrivez le produit..."></textarea>
                  <div class="invalid-feedback" *ngIf="productForm.get('description')?.invalid && productForm.get('description')?.touched">
                    <div *ngIf="productForm.get('description')?.errors?.['required']">
                      La description est requise
                    </div>
                    <div *ngIf="productForm.get('description')?.errors?.['minlength']">
                      La description doit contenir au moins 6 caractères
                    </div>
                  </div>
                </div>
                
                <div class="mb-4">
                  <label class="form-label">Prix unitaire (F CFA) *</label>
                  <div class="input-group">
                    <span class="input-group-text">F CFA</span>
                    <input 
                      type="number" 
                      step="0.01"
                      min="0"
                      class="form-control" 
                      formControlName="prixUnitaire"
                      [class.is-invalid]="productForm.get('prixUnitaire')?.invalid && productForm.get('prixUnitaire')?.touched"
                      placeholder="0.00">
                  </div>
                  <div class="invalid-feedback" *ngIf="productForm.get('prixUnitaire')?.invalid && productForm.get('prixUnitaire')?.touched">
                    <div *ngIf="productForm.get('prixUnitaire')?.errors?.['required']">
                      Le prix unitaire est requis
                    </div>
                    <div *ngIf="productForm.get('prixUnitaire')?.errors?.['min']">
                      Le prix doit être supérieur à 0
                    </div>
                  </div>
                </div>
                
                <div class="d-flex gap-2">
                  <button 
                    type="submit" 
                    class="btn btn-primary flex-fill"
                    [disabled]="productForm.invalid || loading">
                    <span class="spinner-border spinner-border-sm me-2" *ngIf="loading"></span>
                    <i class="bi bi-check-circle me-1" *ngIf="!loading"></i>
                    {{ isEdit ? 'Modifier' : 'Créer' }}
                  </button>
                  <button 
                    type="button" 
                    class="btn btn-outline-secondary"
                    (click)="goBack()">
                    <i class="bi bi-arrow-left"></i>
                    Retour
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  loading = false;
  error = '';
  isEdit = false;
  productId?: number;

  constructor(
      private fb: FormBuilder,
      private productService: ProductService,
      private router: Router,
      private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      prixUnitaire: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.productId = +id;
      this.loadProduct();
    }
  }

  loadProduct(): void {
    if (this.productId) {
      // Simulation de chargement pour la démonstration
      const mockProduct = {
        id: this.productId,
        nom: 'Produit Test',
        description: 'Description du produit test pour démonstration',
        prixUnitaire: 9999
      };

      this.productForm.patchValue(mockProduct);
    }
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      this.error = '';

      const productData: Product = this.productForm.value;

      // Simulation de sauvegarde
      setTimeout(() => {
        this.loading = false;
        this.router.navigate(['/products'], {
          state: {
            successMessage: `Le produit "${productData.nom}" a été ${this.isEdit ? 'modifié' : 'créé'} avec succès.`
          }
        });
      }, 1000);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
