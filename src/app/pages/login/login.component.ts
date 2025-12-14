/**
 * PAGE DE CONNEXION - LoginComponent
 * ====================================
 * Formulaire de connexion utilisateur avec:
 * - Email et mot de passe
 * - Validation des champs
 * - Messages d'erreur
 * - Redirection après connexion
 * 
 * CONCEPTS ANGULAR:
 * - FormsModule: Pour les formulaires template-driven
 * - ngModel: Two-way data binding (liaison bidirectionnelle)
 * - Router: Pour la navigation après connexion
 */

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <!-- Décoration gauche -->
        <div class="auth-banner">
          <div class="banner-content">
            <i class="fas fa-book-open"></i>
            <h2>Librairie<span>Tunisie</span></h2>
            <p>Connectez-vous pour profiter de tous nos services</p>
            <ul class="benefits">
              <li><i class="fas fa-check"></i> Suivez vos commandes</li>
              <li><i class="fas fa-check"></i> Sauvegardez vos favoris</li>
              <li><i class="fas fa-check"></i> Offres exclusives membres</li>
              <li><i class="fas fa-check"></i> Historique d'achats</li>
            </ul>
          </div>
        </div>

        <!-- Formulaire de connexion -->
        <div class="auth-form-container">
          <div class="auth-form-header">
            <h1>Connexion</h1>
            <p>Bienvenue! Connectez-vous à votre compte</p>
          </div>

          <form class="auth-form" (ngSubmit)="onLogin()">
            <!-- Email -->
            <div class="form-group">
              <label for="email">
                <i class="fas fa-envelope"></i> Adresse email
              </label>
              <input 
                type="email" 
                id="email"
                [(ngModel)]="email"
                name="email"
                placeholder="votre.email@exemple.com"
                required
                [class.error]="errorMessage()"
              >
            </div>

            <!-- Mot de passe -->
            <div class="form-group">
              <label for="password">
                <i class="fas fa-lock"></i> Mot de passe
              </label>
              <div class="password-input">
                <input 
                  [type]="showPassword() ? 'text' : 'password'"
                  id="password"
                  [(ngModel)]="password"
                  name="password"
                  placeholder="Votre mot de passe"
                  required
                  [class.error]="errorMessage()"
                >
                <button 
                  type="button" 
                  class="toggle-password"
                  (click)="togglePassword()"
                >
                  <i [class]="showPassword() ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Options -->
            <div class="form-options">
              <label class="remember-me">
                <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe">
                <span>Se souvenir de moi</span>
              </label>
              <a href="#" class="forgot-password">Mot de passe oublié?</a>
            </div>

            <!-- Message d'erreur -->
            @if (errorMessage()) {
              <div class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                {{ errorMessage() }}
              </div>
            }

            <!-- Bouton connexion -->
            <button 
              type="submit" 
              class="btn-submit"
              [disabled]="isLoading()"
            >
              @if (isLoading()) {
                <i class="fas fa-spinner fa-spin"></i> Connexion en cours...
              } @else {
                <i class="fas fa-sign-in-alt"></i> Se connecter
              }
            </button>
          </form>

          <!-- Lien inscription -->
          <div class="auth-footer">
            <p>Pas encore de compte?</p>
            <a routerLink="/inscription" class="link-register">
              Créer un compte <i class="fas fa-arrow-right"></i>
            </a>
          </div>

          <!-- Connexion sociale (décoratif) -->
          <div class="social-login">
            <span class="divider">ou continuer avec</span>
            <div class="social-buttons">
              <button type="button" class="btn-social google">
                <i class="fab fa-google"></i>
              </button>
              <button type="button" class="btn-social facebook">
                <i class="fab fa-facebook-f"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
      padding: 20px;
    }

    .auth-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      max-width: 1000px;
      width: 100%;
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
    }

    /* BANNER */
    .auth-banner {
      background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
      color: white;
      padding: 60px 40px;
      display: flex;
      align-items: center;
    }

    .banner-content {
      text-align: center;
    }

    .banner-content i {
      font-size: 4rem;
      color: #fc8181;
      margin-bottom: 20px;
    }

    .banner-content h2 {
      font-size: 2rem;
      margin-bottom: 15px;
    }

    .banner-content h2 span {
      color: #fc8181;
    }

    .banner-content p {
      opacity: 0.9;
      margin-bottom: 30px;
    }

    .benefits {
      text-align: left;
      list-style: none;
      padding: 0;
    }

    .benefits li {
      padding: 10px 0;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .benefits li i {
      font-size: 1rem;
      color: #68d391;
      margin: 0;
    }

    /* FORM CONTAINER */
    .auth-form-container {
      padding: 60px 50px;
    }

    .auth-form-header {
      margin-bottom: 35px;
    }

    .auth-form-header h1 {
      color: #1a365d;
      font-size: 2rem;
      margin-bottom: 8px;
    }

    .auth-form-header p {
      color: #718096;
    }

    .form-group {
      margin-bottom: 25px;
    }

    .form-group label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #4a5568;
      font-weight: 500;
      margin-bottom: 10px;
    }

    .form-group label i {
      color: #e53e3e;
    }

    .form-group input {
      width: 100%;
      padding: 15px 18px;
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      font-size: 1rem;
      transition: all 0.3s;
    }

    .form-group input:focus {
      outline: none;
      border-color: #e53e3e;
      box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
    }

    .form-group input.error {
      border-color: #e53e3e;
    }

    .password-input {
      position: relative;
    }

    .password-input input {
      padding-right: 50px;
    }

    .toggle-password {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #718096;
      cursor: pointer;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
    }

    .remember-me {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #4a5568;
      cursor: pointer;
    }

    .remember-me input {
      width: 18px;
      height: 18px;
      accent-color: #e53e3e;
    }

    .forgot-password {
      color: #e53e3e;
      font-size: 0.9rem;
      text-decoration: none;
    }

    .forgot-password:hover {
      text-decoration: underline;
    }

    .error-message {
      background: #fed7d7;
      color: #c53030;
      padding: 12px 15px;
      border-radius: 8px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.9rem;
    }

    .btn-submit {
      width: 100%;
      padding: 16px;
      background: #e53e3e;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.3s;
    }

    .btn-submit:hover:not(:disabled) {
      background: #c53030;
      transform: translateY(-2px);
    }

    .btn-submit:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
    }

    .auth-footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 25px;
      border-top: 1px solid #e2e8f0;
    }

    .auth-footer p {
      color: #718096;
      margin-bottom: 10px;
    }

    .link-register {
      color: #e53e3e;
      font-weight: 600;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .link-register:hover {
      gap: 12px;
    }

    /* Social Login */
    .social-login {
      margin-top: 30px;
      text-align: center;
    }

    .divider {
      display: block;
      color: #a0aec0;
      font-size: 0.9rem;
      margin-bottom: 20px;
      position: relative;
    }

    .social-buttons {
      display: flex;
      justify-content: center;
      gap: 15px;
    }

    .btn-social {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 2px solid #e2e8f0;
      background: white;
      cursor: pointer;
      transition: all 0.3s;
      font-size: 1.2rem;
    }

    .btn-social.google {
      color: #ea4335;
    }

    .btn-social.facebook {
      color: #1877f2;
    }

    .btn-social:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .auth-container {
        grid-template-columns: 1fr;
      }

      .auth-banner {
        display: none;
      }

      .auth-form-container {
        padding: 40px 30px;
      }
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  // État du formulaire
  email = '';
  password = '';
  rememberMe = false;

  // Signals pour l'état de l'UI
  isLoading = signal(false);
  errorMessage = signal('');
  showPassword = signal(false);

  /**
   * Affiche/masque le mot de passe
   */
  togglePassword(): void {
    this.showPassword.set(!this.showPassword());
  }

  /**
   * Soumet le formulaire de connexion
   */
  onLogin(): void {
    // Validation basique
    if (!this.email || !this.password) {
      this.errorMessage.set('Veuillez remplir tous les champs');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login(this.email, this.password).subscribe({
      next: (success: boolean) => {
        this.isLoading.set(false);
        
        if (success) {
          // Connexion réussie - rediriger vers l'accueil
          this.router.navigate(['/accueil']);
        } else {
          // Échec de connexion
          this.errorMessage.set('Email ou mot de passe incorrect');
        }
      },
      error: (err: Error) => {
        this.isLoading.set(false);
        this.errorMessage.set('Une erreur est survenue. Veuillez réessayer.');
        console.error('Erreur login:', err);
      }
    });
  }
}
