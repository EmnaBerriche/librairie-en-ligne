import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services';

/**
 * RegisterComponent - Composant de la page d'inscription
 * 
 * Permet aux nouveaux utilisateurs de créer un compte.
 * 
 * Fonctionnalités:
 * - Formulaire d'inscription (nom, email, mot de passe, confirmation)
 * - Validation des champs côté client
 * - Vérification de correspondance des mots de passe
 * - Affichage des erreurs de validation
 * - Redirection après inscription réussie
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="register-page">
      <div class="register-container">
        <!-- En-tête -->
        <div class="register-header">
          <div class="logo">
            <i class="fas fa-book-open"></i>
          </div>
          <h1>Créer un compte</h1>
          <p>Rejoignez Librairie En Ligne et profitez de nos offres</p>
        </div>

        <!-- Formulaire d'inscription -->
        <form class="register-form" (ngSubmit)="onSubmit()">
          <!-- Message d'erreur global -->
          @if (errorMessage()) {
            <div class="error-alert">
              <i class="fas fa-exclamation-circle"></i>
              <span>{{ errorMessage() }}</span>
            </div>
          }

          <!-- Champ Nom complet -->
          <div class="form-group">
            <label for="name">
              <i class="fas fa-user"></i>
              Nom complet
            </label>
            <input
              type="text"
              id="name"
              [(ngModel)]="name"
              name="name"
              placeholder="Votre nom complet"
              required
              minlength="3"
              [class.error]="nameError()"
            />
            @if (nameError()) {
              <span class="field-error">{{ nameError() }}</span>
            }
          </div>

          <!-- Champ Email -->
          <div class="form-group">
            <label for="email">
              <i class="fas fa-envelope"></i>
              Adresse email
            </label>
            <input
              type="email"
              id="email"
              [(ngModel)]="email"
              name="email"
              placeholder="votre.email@exemple.com"
              required
              [class.error]="emailError()"
            />
            @if (emailError()) {
              <span class="field-error">{{ emailError() }}</span>
            }
          </div>

          <!-- Champ Mot de passe -->
          <div class="form-group">
            <label for="password">
              <i class="fas fa-lock"></i>
              Mot de passe
            </label>
            <div class="password-input">
              <input
                [type]="showPassword() ? 'text' : 'password'"
                id="password"
                [(ngModel)]="password"
                name="password"
                placeholder="Créez un mot de passe"
                required
                minlength="6"
                [class.error]="passwordError()"
              />
              <button
                type="button"
                class="toggle-password"
                (click)="showPassword.set(!showPassword())"
              >
                <i [class]="showPassword() ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            @if (passwordError()) {
              <span class="field-error">{{ passwordError() }}</span>
            }
            
            <!-- Indicateur de force du mot de passe -->
            @if (password.length > 0) {
              <div class="password-strength">
                <div class="strength-bar">
                  <div 
                    class="strength-fill"
                    [style.width]="passwordStrength() + '%'"
                    [class.weak]="passwordStrength() < 40"
                    [class.medium]="passwordStrength() >= 40 && passwordStrength() < 70"
                    [class.strong]="passwordStrength() >= 70"
                  ></div>
                </div>
                <span class="strength-text">
                  @if (passwordStrength() < 40) {
                    Faible
                  } @else if (passwordStrength() < 70) {
                    Moyen
                  } @else {
                    Fort
                  }
                </span>
              </div>
            }
          </div>

          <!-- Champ Confirmation mot de passe -->
          <div class="form-group">
            <label for="confirmPassword">
              <i class="fas fa-lock"></i>
              Confirmer le mot de passe
            </label>
            <div class="password-input">
              <input
                [type]="showConfirmPassword() ? 'text' : 'password'"
                id="confirmPassword"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
                placeholder="Confirmez votre mot de passe"
                required
                [class.error]="confirmPasswordError()"
              />
              <button
                type="button"
                class="toggle-password"
                (click)="showConfirmPassword.set(!showConfirmPassword())"
              >
                <i [class]="showConfirmPassword() ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            @if (confirmPasswordError()) {
              <span class="field-error">{{ confirmPasswordError() }}</span>
            }
          </div>

          <!-- Conditions d'utilisation -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input
                type="checkbox"
                [(ngModel)]="acceptTerms"
                name="acceptTerms"
              />
              <span class="checkmark"></span>
              <span class="label-text">
                J'accepte les <a href="#" (click)="$event.preventDefault()">conditions d'utilisation</a> 
                et la <a href="#" (click)="$event.preventDefault()">politique de confidentialité</a>
              </span>
            </label>
          </div>

          <!-- Bouton d'inscription -->
          <button
            type="submit"
            class="btn-register"
            [disabled]="isLoading() || !acceptTerms"
          >
            @if (isLoading()) {
              <i class="fas fa-spinner fa-spin"></i>
              Création en cours...
            } @else {
              <i class="fas fa-user-plus"></i>
              Créer mon compte
            }
          </button>
        </form>

        <!-- Lien vers connexion -->
        <div class="register-footer">
          <p>Vous avez déjà un compte ?</p>
          <a routerLink="/login" class="link-login">
            Se connecter
            <i class="fas fa-arrow-right"></i>
          </a>
        </div>

        <!-- Avantages -->
        <div class="benefits">
          <h3>Avantages de votre compte</h3>
          <ul>
            <li>
              <i class="fas fa-check-circle"></i>
              Suivi de vos commandes en temps réel
            </li>
            <li>
              <i class="fas fa-check-circle"></i>
              Historique de vos achats
            </li>
            <li>
              <i class="fas fa-check-circle"></i>
              Offres exclusives et promotions
            </li>
            <li>
              <i class="fas fa-check-circle"></i>
              Liste de souhaits personnalisée
            </li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .register-page {
      min-height: calc(100vh - 200px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 1rem;
      background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
    }

    .register-container {
      background: white;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
      padding: 3rem;
      width: 100%;
      max-width: 500px;
    }

    /* En-tête */
    .register-header {
      text-align: center;
      margin-bottom: 2rem;

      .logo {
        width: 70px;
        height: 70px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1rem;

        i {
          font-size: 2rem;
          color: white;
        }
      }

      h1 {
        font-size: 1.75rem;
        color: var(--text-color);
        margin-bottom: 0.5rem;
      }

      p {
        color: var(--text-light);
        font-size: 0.95rem;
      }
    }

    /* Formulaire */
    .register-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .error-alert {
      background: #fee2e2;
      border: 1px solid #fecaca;
      color: #dc2626;
      padding: 0.875rem 1rem;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.9rem;

      i {
        font-size: 1.1rem;
      }
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;

      label {
        font-weight: 500;
        color: var(--text-color);
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;

        i {
          color: var(--primary-color);
          font-size: 0.85rem;
        }
      }

      input[type="text"],
      input[type="email"],
      input[type="password"] {
        padding: 0.875rem 1rem;
        border: 2px solid #e5e7eb;
        border-radius: 10px;
        font-size: 1rem;
        transition: all 0.3s ease;
        width: 100%;
        box-sizing: border-box;

        &:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 4px rgba(139, 69, 19, 0.1);
        }

        &::placeholder {
          color: #9ca3af;
        }

        &.error {
          border-color: #ef4444;
          
          &:focus {
            box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
          }
        }
      }
    }

    .password-input {
      position: relative;
      
      input {
        padding-right: 3rem;
      }

      .toggle-password {
        position: absolute;
        right: 1rem;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: var(--text-light);
        cursor: pointer;
        padding: 0.25rem;
        transition: color 0.3s ease;

        &:hover {
          color: var(--primary-color);
        }
      }
    }

    /* Force du mot de passe */
    .password-strength {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: 0.25rem;

      .strength-bar {
        flex: 1;
        height: 4px;
        background: #e5e7eb;
        border-radius: 2px;
        overflow: hidden;

        .strength-fill {
          height: 100%;
          border-radius: 2px;
          transition: all 0.3s ease;

          &.weak {
            background: #ef4444;
          }

          &.medium {
            background: #f59e0b;
          }

          &.strong {
            background: #22c55e;
          }
        }
      }

      .strength-text {
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--text-light);
        min-width: 50px;
      }
    }

    .field-error {
      color: #ef4444;
      font-size: 0.8rem;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    /* Checkbox */
    .checkbox-group {
      .checkbox-label {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        cursor: pointer;
        font-size: 0.85rem;
        color: var(--text-light);

        input[type="checkbox"] {
          display: none;
        }

        .checkmark {
          width: 20px;
          height: 20px;
          min-width: 20px;
          border: 2px solid #d1d5db;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;

          &::after {
            content: '✓';
            color: white;
            font-size: 0.75rem;
            opacity: 0;
            transition: opacity 0.2s ease;
          }
        }

        input:checked + .checkmark {
          background: var(--primary-color);
          border-color: var(--primary-color);

          &::after {
            opacity: 1;
          }
        }

        .label-text {
          line-height: 1.4;

          a {
            color: var(--primary-color);
            text-decoration: none;

            &:hover {
              text-decoration: underline;
            }
          }
        }
      }
    }

    /* Bouton d'inscription */
    .btn-register {
      background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
      color: white;
      border: none;
      padding: 1rem;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
      margin-top: 0.5rem;

      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 10px 20px rgba(139, 69, 19, 0.3);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    }

    /* Pied de page */
    .register-footer {
      text-align: center;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #e5e7eb;

      p {
        color: var(--text-light);
        margin-bottom: 0.5rem;
        font-size: 0.9rem;
      }

      .link-login {
        color: var(--primary-color);
        font-weight: 600;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: all 0.3s ease;

        &:hover {
          gap: 0.75rem;
        }
      }
    }

    /* Avantages */
    .benefits {
      margin-top: 2rem;
      padding: 1.5rem;
      background: #f9fafb;
      border-radius: 12px;

      h3 {
        font-size: 1rem;
        color: var(--text-color);
        margin-bottom: 1rem;
        text-align: center;
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;

        li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-light);

          i {
            color: #22c55e;
            font-size: 0.9rem;
          }
        }
      }
    }

    /* Responsive */
    @media (max-width: 480px) {
      .register-container {
        padding: 2rem 1.5rem;
      }

      .register-header h1 {
        font-size: 1.5rem;
      }

      .benefits ul {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class RegisterComponent {
  // Injection des dépendances
  private authService = inject(AuthService);
  private router = inject(Router);

  // Champs du formulaire
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  acceptTerms = false;

  // États
  isLoading = signal(false);
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  errorMessage = signal('');
  nameError = signal('');
  emailError = signal('');
  passwordError = signal('');
  confirmPasswordError = signal('');

  /**
   * Calcule la force du mot de passe
   * Retourne un pourcentage de 0 à 100
   */
  passwordStrength = signal(0);

  /**
   * Valide le formulaire avant soumission
   */
  validateForm(): boolean {
    let isValid = true;
    
    // Reset des erreurs
    this.nameError.set('');
    this.emailError.set('');
    this.passwordError.set('');
    this.confirmPasswordError.set('');
    this.errorMessage.set('');

    // Validation du nom
    if (!this.name.trim()) {
      this.nameError.set('Le nom est requis');
      isValid = false;
    } else if (this.name.trim().length < 3) {
      this.nameError.set('Le nom doit contenir au moins 3 caractères');
      isValid = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.email.trim()) {
      this.emailError.set('L\'email est requis');
      isValid = false;
    } else if (!emailRegex.test(this.email)) {
      this.emailError.set('Format d\'email invalide');
      isValid = false;
    }

    // Validation du mot de passe
    if (!this.password) {
      this.passwordError.set('Le mot de passe est requis');
      isValid = false;
    } else if (this.password.length < 6) {
      this.passwordError.set('Le mot de passe doit contenir au moins 6 caractères');
      isValid = false;
    }

    // Validation de la confirmation
    if (!this.confirmPassword) {
      this.confirmPasswordError.set('Veuillez confirmer le mot de passe');
      isValid = false;
    } else if (this.password !== this.confirmPassword) {
      this.confirmPasswordError.set('Les mots de passe ne correspondent pas');
      isValid = false;
    }

    // Validation des conditions
    if (!this.acceptTerms) {
      this.errorMessage.set('Veuillez accepter les conditions d\'utilisation');
      isValid = false;
    }

    return isValid;
  }

  /**
   * Met à jour l'indicateur de force du mot de passe
   */
  updatePasswordStrength(): void {
    let strength = 0;
    const password = this.password;

    if (password.length >= 6) strength += 20;
    if (password.length >= 10) strength += 20;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 15;

    this.passwordStrength.set(Math.min(strength, 100));
  }

  /**
   * Gère la soumission du formulaire
   */
  onSubmit(): void {
    // Mise à jour de la force du mot de passe
    this.updatePasswordStrength();
    
    // Validation
    if (!this.validateForm()) {
      return;
    }

    // Début du chargement
    this.isLoading.set(true);
    this.errorMessage.set('');

    // Appel au service d'authentification
    this.authService.register(this.name.trim(), this.email.trim(), this.password).subscribe({
      next: (success) => {
        this.isLoading.set(false);
        if (success) {
          // Inscription réussie, redirection vers l'accueil
          this.router.navigate(['/']);
        } else {
          this.errorMessage.set('Cette adresse email est déjà utilisée');
        }
      },
      error: (error) => {
        this.isLoading.set(false);
        console.error('Erreur lors de l\'inscription:', error);
        this.errorMessage.set('Une erreur est survenue. Veuillez réessayer.');
      }
    });
  }
}
