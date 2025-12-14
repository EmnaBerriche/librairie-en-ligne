/**
 * DASHBOARD ADMIN - Page principale d'administration
 * ===================================================
 * Affiche les statistiques et les liens vers les différentes
 * sections d'administration.
 */

import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AdminService, DashboardStats } from '../../services/admin.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { OrderStatus } from '../../models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="sidebar-header">
          <i class="fas fa-cog"></i>
          <h2>Administration</h2>
        </div>
        
        <nav class="sidebar-nav">
          <a routerLink="/admin" [routerLinkActive]="'active'" [routerLinkActiveOptions]="{exact: true}">
            <i class="fas fa-tachometer-alt"></i>
            Dashboard
          </a>
          <a routerLink="/admin/livres" routerLinkActive="active">
            <i class="fas fa-book"></i>
            Livres
          </a>
          <a routerLink="/admin/fournitures" routerLinkActive="active">
            <i class="fas fa-pencil-ruler"></i>
            Fournitures
          </a>
          <a routerLink="/admin/utilisateurs" routerLinkActive="active">
            <i class="fas fa-users"></i>
            Utilisateurs
          </a>
          <a routerLink="/admin/commandes" routerLinkActive="active">
            <i class="fas fa-shopping-bag"></i>
            Commandes
          </a>
        </nav>

        <div class="sidebar-footer">
          <a routerLink="/" class="back-to-site">
            <i class="fas fa-arrow-left"></i>
            Retour au site
          </a>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="admin-main">
        <header class="admin-header">
          <h1>Tableau de bord</h1>
          <div class="admin-user">
            <span>Bienvenue, {{ authService.currentUser()?.name }}</span>
            <i class="fas fa-user-shield"></i>
          </div>
        </header>

        <div class="admin-content">
          <!-- Stats Cards -->
          @if (isLoading()) {
            <div class="loading">
              <i class="fas fa-spinner fa-spin"></i>
              Chargement...
            </div>
          } @else {
            <div class="stats-grid">
              <div class="stat-card books">
                <div class="stat-icon">
                  <i class="fas fa-book"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ stats()?.totalLivres || 0 }}</h3>
                  <p>Livres</p>
                </div>
                <a routerLink="/admin/livres" class="stat-link">
                  Gérer <i class="fas fa-arrow-right"></i>
                </a>
              </div>

              <div class="stat-card supplies">
                <div class="stat-icon">
                  <i class="fas fa-pencil-ruler"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ stats()?.totalFournitures || 0 }}</h3>
                  <p>Fournitures</p>
                </div>
                <a routerLink="/admin/fournitures" class="stat-link">
                  Gérer <i class="fas fa-arrow-right"></i>
                </a>
              </div>

              <div class="stat-card users">
                <div class="stat-icon">
                  <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ stats()?.totalUsers || 0 }}</h3>
                  <p>Utilisateurs</p>
                </div>
                <a routerLink="/admin/utilisateurs" class="stat-link">
                  Gérer <i class="fas fa-arrow-right"></i>
                </a>
              </div>

              <div class="stat-card stock">
                <div class="stat-icon">
                  <i class="fas fa-boxes"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ stats()?.totalStock || 0 }}</h3>
                  <p>Stock total</p>
                </div>
              </div>

              <div class="stat-card promo">
                <div class="stat-icon">
                  <i class="fas fa-tags"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ stats()?.produitsEnPromo || 0 }}</h3>
                  <p>En promotion</p>
                </div>
              </div>

              <div class="stat-card orders">
                <div class="stat-icon">
                  <i class="fas fa-shopping-bag"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ totalCommandes() }}</h3>
                  <p>Commandes</p>
                </div>
                <a routerLink="/admin/commandes" class="stat-link">
                  Gérer <i class="fas fa-arrow-right"></i>
                </a>
              </div>

              <div class="stat-card pending">
                <div class="stat-icon">
                  <i class="fas fa-clock"></i>
                </div>
                <div class="stat-info">
                  <h3>{{ commandesEnAttente() }}</h3>
                  <p>En attente</p>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <section class="quick-actions">
              <h2>Actions rapides</h2>
              <div class="actions-grid">
                <a routerLink="/admin/livres" [queryParams]="{action: 'new'}" class="action-btn">
                  <i class="fas fa-plus"></i>
                  Ajouter un livre
                </a>
                <a routerLink="/admin/fournitures" [queryParams]="{action: 'new'}" class="action-btn">
                  <i class="fas fa-plus"></i>
                  Ajouter une fourniture
                </a>
                <a routerLink="/admin/utilisateurs" class="action-btn">
                  <i class="fas fa-user-plus"></i>
                  Voir les utilisateurs
                </a>
                <a routerLink="/admin/commandes" class="action-btn orders-btn">
                  <i class="fas fa-shopping-bag"></i>
                  Gérer les commandes
                </a>
              </div>
            </section>
          }
        </div>
      </main>
    </div>
  `,
  styles: [`
    .admin-layout {
      display: flex;
      min-height: 100vh;
      background: #f0f2f5;
    }

    /* Sidebar */
    .admin-sidebar {
      width: 260px;
      background: linear-gradient(180deg, #1a365d 0%, #2d4a7c 100%);
      color: white;
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
      z-index: 100;
    }

    .sidebar-header {
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border-bottom: 1px solid rgba(255,255,255,0.1);

      i {
        font-size: 1.5rem;
      }

      h2 {
        font-size: 1.25rem;
        font-weight: 600;
      }
    }

    .sidebar-nav {
      flex: 1;
      padding: 1rem 0;

      a {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.875rem 1.5rem;
        color: rgba(255,255,255,0.8);
        text-decoration: none;
        transition: all 0.3s ease;
        border-left: 3px solid transparent;

        i {
          width: 20px;
          text-align: center;
        }

        &:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        &.active {
          background: rgba(255,255,255,0.15);
          color: white;
          border-left-color: #e53e3e;
        }
      }
    }

    .sidebar-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid rgba(255,255,255,0.1);

      .back-to-site {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: rgba(255,255,255,0.7);
        text-decoration: none;
        font-size: 0.9rem;
        transition: color 0.3s ease;

        &:hover {
          color: white;
        }
      }
    }

    /* Main Content */
    .admin-main {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
    }

    .admin-header {
      background: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      position: sticky;
      top: 0;
      z-index: 50;

      h1 {
        font-size: 1.5rem;
        color: #1a365d;
      }

      .admin-user {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: #4a5568;

        i {
          font-size: 1.25rem;
          color: #e53e3e;
        }
      }
    }

    .admin-content {
      padding: 2rem;
      flex: 1;
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 3rem;
      color: #718096;
      font-size: 1.1rem;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
      }

      &.books::before { background: #3182ce; }
      &.supplies::before { background: #38a169; }
      &.users::before { background: #d69e2e; }
      &.stock::before { background: #805ad5; }
      &.promo::before { background: #e53e3e; }

      .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;

        i {
          font-size: 1.5rem;
          color: white;
        }
      }

      &.books .stat-icon { background: #3182ce; }
      &.supplies .stat-icon { background: #38a169; }
      &.users .stat-icon { background: #d69e2e; }
      &.stock .stat-icon { background: #805ad5; }
      &.promo .stat-icon { background: #e53e3e; }

      .stat-info {
        h3 {
          font-size: 2rem;
          font-weight: 700;
          color: #1a365d;
          margin-bottom: 0.25rem;
        }

        p {
          color: #718096;
          font-size: 0.9rem;
        }
      }

      .stat-link {
        margin-top: auto;
        padding-top: 1rem;
        color: #3182ce;
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        transition: gap 0.3s ease;

        &:hover {
          gap: 0.75rem;
        }
      }
    }

    /* Quick Actions */
    .quick-actions {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);

      h2 {
        font-size: 1.1rem;
        color: #1a365d;
        margin-bottom: 1rem;
      }
    }

    .actions-grid {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: linear-gradient(135deg, #e53e3e, #c53030);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 500;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(229, 62, 62, 0.3);
      }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .admin-sidebar {
        width: 70px;

        .sidebar-header h2,
        .sidebar-nav a span,
        .sidebar-footer span {
          display: none;
        }
      }

      .admin-main {
        margin-left: 70px;
      }

      .admin-content {
        padding: 1rem;
      }
    }

    .stat-card.orders {
      .stat-icon {
        background: linear-gradient(135deg, #8b5cf6, #7c3aed);
      }
    }

    .stat-card.pending {
      .stat-icon {
        background: linear-gradient(135deg, #f59e0b, #d97706);
      }
    }

    .orders-btn {
      background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;

      &:hover {
        box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3) !important;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  adminService = inject(AdminService);
  authService = inject(AuthService);
  orderService = inject(OrderService);

  stats = signal<DashboardStats | null>(null);
  commandes = signal<any[]>([]);
  isLoading = signal(true);

  // Computed pour les stats commandes
  totalCommandes = computed(() => this.commandes().length);
  commandesEnAttente = computed(() => 
    this.commandes().filter(c => c.status === OrderStatus.EN_ATTENTE).length
  );

  ngOnInit(): void {
    this.loadStats();
    this.loadCommandes();
  }

  loadStats(): void {
    this.adminService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur chargement stats:', err);
        this.isLoading.set(false);
      }
    });
  }

  loadCommandes(): void {
    this.orderService.getAllOrders().subscribe({
      next: (data) => this.commandes.set(data),
      error: (err) => console.error('Erreur chargement commandes:', err)
    });
  }
}
