import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-4">
          <div class="card shadow">
            <div class="card-body p-4">
              <div class="text-center mb-4">
                <i class="bi bi-shop fs-1 text-primary"></i>
                <h3 class="mt-2">Connexion</h3>
                <p class="text-muted">Accédez à votre espace de gestion</p>
              </div>
              
              <div class="alert alert-info" *ngIf="!error">
                <small>
                  <strong>Comptes de test :</strong><br>
                  Manager: manager/password<br>
                  Client: client1/password
                </small>
              </div>
              
              <div class="alert alert-danger" *ngIf="error">
                {{ error }}
              </div>
              
              <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Nom d'utilisateur</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    formControlName="username"
                    [class.is-invalid]="loginForm.get('username')?.invalid && loginForm.get('username')?.touched">
                  <div class="invalid-feedback" *ngIf="loginForm.get('username')?.invalid && loginForm.get('username')?.touched">
                    Le nom d'utilisateur est requis
                  </div>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Mot de passe</label>
                  <input 
                    type="password" 
                    class="form-control" 
                    formControlName="password"
                    [class.is-invalid]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                  <div class="invalid-feedback" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                    Le mot de passe est requis
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  class="btn btn-primary w-100"
                  [disabled]="loginForm.invalid || loading">
                  <span class="spinner-border spinner-border-sm me-2" *ngIf="loading"></span>
                  Se connecter
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = '';
      
      // Simulation d'authentification pour la démonstration
      const { username, password } = this.loginForm.value;
      
      setTimeout(() => {
        if ((username === 'manager' && password === 'password') || 
            (username.startsWith('client') && password === 'password')) {
          
          const mockUser = {
            id: 1,
            username: username,
            email: `${username}@boutique.com`,
            roles: username === 'manager' ? 
              [{ id: 2, name: 'MANAGER' }] : 
              [{ id: 1, name: 'CLIENT' }]
          };
          
          const mockResponse = {
            token: 'mock-jwt-token-' + Date.now(),
            user: mockUser
          };
          
          localStorage.setItem('token', mockResponse.token);
          localStorage.setItem('user', JSON.stringify(mockResponse.user));
          this.authService['currentUserSubject'].next(mockResponse.user);
          
          this.router.navigate(['/products']);
        } else {
          this.error = 'Nom d\'utilisateur ou mot de passe incorrect';
        }
        this.loading = false;
      }, 1000);
    }
  }
}