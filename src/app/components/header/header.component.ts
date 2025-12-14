/**
 * COMPOSANT HEADER - Navigation principale
 * ==========================================
 * Ce composant affiche l'en-tête du site avec:
 * - Logo et nom du site
 * - Barre de recherche
 * - Navigation principale
 * - Icône panier avec compteur
 * - Menu utilisateur (connexion/déconnexion)
 * 
 * CONCEPTS ANGULAR:
 * - @Component: Décorateur qui définit un composant
 * - selector: Balise HTML pour utiliser le composant
 * - imports: Modules/composants nécessaires (standalone)
 * - inject(): Injection de dépendances moderne
 */

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  template: `
    <header class="header">
      <!-- Top bar avec informations de contact -->
      <div class="top-bar">
        <div class="container">
          <span><i class="fas fa-phone"></i> +216 71 123 456</span>
          <span><i class="fas fa-envelope"></i> contact&#64;librairie-tunisie.tn</span>
          <span><i class="fas fa-map-marker-alt"></i> Tunis, Tunisie</span>
        </div>
      </div>

      <!-- Navigation principale -->
      <nav class="main-nav">
        <div class="container nav-content">
          <!-- Logo -->
          <a routerLink="/" class="logo">
            <i class="fas fa-book-open"></i>
            <span>Librairie<strong>Tunisie</strong></span>
          </a>

          <!-- Barre de recherche -->
          <div class="search-bar">
            <input 
              type="text" 
              [(ngModel)]="searchTerm"
              (keyup.enter)="onSearch()"
              placeholder="Rechercher un livre, une fourniture..."
            >
            <button (click)="onSearch()">
              <i class="fas fa-search"></i>
            </button>
          </div>

          <!-- Actions utilisateur -->
          <div class="nav-actions">
            <a routerLink="/panier" class="cart-icon">
              <i class="fas fa-shopping-cart"></i>
              @if (cartService.totalItems() > 0) {
                <span class="cart-badge">{{ cartService.totalItems() }}</span>
              }
            </a>
            
            <!-- Menu utilisateur -->
            @if (authService.isAuthenticated()) {
              <!-- Utilisateur connecté -->
              <div class="user-menu" (click)="toggleUserMenu()">
                <div class="user-avatar">
                  <i class="fas fa-user"></i>
                </div>
                <span class="user-name">{{ authService.currentUser()?.name }}</span>
                <i class="fas fa-chevron-down"></i>
                
                @if (userMenuOpen()) {
                  <div class="user-dropdown">
                    @if (authService.isAdmin()) {
                      <!-- Lien Admin - visible uniquement pour les administrateurs -->
                      <a routerLink="/admin" class="dropdown-item admin-link">
                        <i class="fas fa-cog"></i>
                        Administration
                      </a>
                      <hr>
                    }
                    <a routerLink="/compte" class="dropdown-item">
                      <i class="fas fa-user-circle"></i>
                      Mon compte
                    </a>
                    <a routerLink="/commandes" class="dropdown-item">
                      <i class="fas fa-box"></i>
                      Mes commandes
                    </a>
                    <hr>
                    <button (click)="logout()" class="dropdown-item logout-btn">
                      <i class="fas fa-sign-out-alt"></i>
                      Déconnexion
                    </button>
                  </div>
                }
              </div>
            } @else {
              <!-- Utilisateur non connecté -->
              <a routerLink="/login" class="login-btn">
                <i class="fas fa-sign-in-alt"></i>
                <span>Connexion</span>
              </a>
            }
          </div>

          <!-- Menu hamburger mobile -->
          <button class="mobile-menu-btn" (click)="toggleMenu()">
            <i class="fas fa-bars"></i>
          </button>
        </div>

        <!-- Liens de navigation -->
        <div class="nav-links" [class.active]="menuOpen()">
          <div class="container">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
              Accueil
            </a>
            <a routerLink="/livres" routerLinkActive="active">
              Livres
            </a>
            <a routerLink="/fournitures" routerLinkActive="active">
              Fournitures
            </a>
            <a routerLink="/promotions" routerLinkActive="active">
              Promotions
            </a>
            <a routerLink="/contact" routerLinkActive="active">
              Contact
            </a>
          </div>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      position: sticky;
      top: 0;
      z-index: 1000;
      background: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .top-bar {
      background: #1a365d;
      color: white;
      padding: 8px 0;
      font-size: 0.85rem;
    }

    .top-bar .container {
      display: flex;
      justify-content: flex-end;
      gap: 20px;
    }

    .top-bar span {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .main-nav {
      background: white;
    }

    .nav-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 20px;
      gap: 20px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #1a365d;
      font-size: 1.5rem;
    }

    .logo i {
      color: #e53e3e;
      font-size: 2rem;
    }

    .logo strong {
      color: #e53e3e;
    }

    .search-bar {
      flex: 1;
      max-width: 500px;
      display: flex;
      border: 2px solid #e2e8f0;
      border-radius: 25px;
      overflow: hidden;
    }

    .search-bar input {
      flex: 1;
      padding: 12px 20px;
      border: none;
      outline: none;
      font-size: 1rem;
    }

    .search-bar button {
      padding: 12px 20px;
      background: #e53e3e;
      color: white;
      border: none;
      cursor: pointer;
      transition: background 0.3s;
    }

    .search-bar button:hover {
      background: #c53030;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .cart-icon {
      position: relative;
      color: #1a365d;
      font-size: 1.5rem;
      text-decoration: none;
      transition: color 0.3s;
    }

    .cart-icon:hover {
      color: #e53e3e;
    }

    .cart-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e53e3e;
      color: white;
      font-size: 0.75rem;
      padding: 2px 6px;
      border-radius: 50%;
      min-width: 18px;
      text-align: center;
    }

    /* Bouton de connexion */
    .login-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: linear-gradient(135deg, #e53e3e, #c53030);
      color: white;
      text-decoration: none;
      border-radius: 25px;
      font-weight: 500;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(229, 62, 62, 0.3);
      }

      i {
        font-size: 1rem;
      }
    }

    /* Menu utilisateur */
    .user-menu {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 15px;
      background: #f7fafc;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: #edf2f7;
      }

      .user-avatar {
        width: 35px;
        height: 35px;
        background: linear-gradient(135deg, #e53e3e, #c53030);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
      }

      .user-name {
        font-weight: 500;
        color: #1a365d;
        max-width: 120px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .fa-chevron-down {
        font-size: 0.75rem;
        color: #718096;
        transition: transform 0.3s ease;
      }
    }

    .user-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 10px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
      min-width: 200px;
      padding: 10px 0;
      z-index: 100;

      hr {
        margin: 10px 0;
        border: none;
        border-top: 1px solid #e2e8f0;
      }

      .dropdown-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 20px;
        color: #4a5568;
        text-decoration: none;
        transition: all 0.2s ease;
        border: none;
        background: none;
        width: 100%;
        font-size: 0.95rem;
        cursor: pointer;

        i {
          width: 20px;
          color: #718096;
        }

        &:hover {
          background: #f7fafc;
          color: #1a365d;

          i {
            color: #e53e3e;
          }
        }
      }

      .logout-btn {
        color: #e53e3e;

        i {
          color: #e53e3e;
        }

        &:hover {
          background: #fff5f5;
        }
      }

      .admin-link {
        color: #2b6cb0;
        font-weight: 500;

        i {
          color: #2b6cb0;
        }

        &:hover {
          background: #ebf8ff;
          color: #1a365d;
          
          i {
            color: #1a365d;
          }
        }
      }
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      color: #1a365d;
      cursor: pointer;
    }

    .nav-links {
      background: #f7fafc;
      border-top: 1px solid #e2e8f0;
    }

    .nav-links .container {
      display: flex;
      gap: 30px;
      padding: 15px 20px;
    }

    .nav-links a {
      color: #4a5568;
      text-decoration: none;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 5px;
      transition: all 0.3s;
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: #e53e3e;
      background: rgba(229, 62, 62, 0.1);
    }

    /* Responsive */
    @media (max-width: 768px) {
      .top-bar .container {
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
      }

      .search-bar {
        order: 3;
        width: 100%;
        max-width: none;
      }

      .mobile-menu-btn {
        display: block;
      }

      .nav-links {
        display: none;
      }

      .nav-links.active {
        display: block;
      }

      .nav-links .container {
        flex-direction: column;
        gap: 10px;
      }

      .login-btn span {
        display: none;
      }

      .user-menu .user-name {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  // Injection du service panier
  cartService = inject(CartService);
  
  // Injection du service d'authentification
  authService = inject(AuthService);
  
  // Injection du Router pour la navigation
  private router = inject(Router);

  // Signal pour le terme de recherche
  searchTerm = '';
  
  // Signal pour l'état du menu mobile
  menuOpen = signal(false);
  
  // Signal pour l'état du menu utilisateur
  userMenuOpen = signal(false);

  /**
   * Effectue une recherche
   */
  onSearch(): void {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/recherche'], { 
        queryParams: { q: this.searchTerm } 
      });
    }
  }

  /**
   * Ouvre/ferme le menu mobile
   */
  toggleMenu(): void {
    this.menuOpen.set(!this.menuOpen());
  }

  /**
   * Ouvre/ferme le menu utilisateur
   */
  toggleUserMenu(): void {
    this.userMenuOpen.set(!this.userMenuOpen());
  }

  /**
   * Déconnecte l'utilisateur
   */
  logout(): void {
    this.authService.logout();
    this.userMenuOpen.set(false);
    this.router.navigate(['/']);
  }
}
