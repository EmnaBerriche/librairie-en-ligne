/**
 * GESTION DES UTILISATEURS - Page Admin
 * ======================================
 * Interface pour gérer les utilisateurs:
 * - Liste des utilisateurs
 * - Changer le rôle (user/admin)
 * - Supprimer un utilisateur
 */

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { AuthService, AuthUser } from '../../services/auth.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <a routerLink="/admin" class="back-btn">
            <i class="fas fa-arrow-left"></i>
          </a>
          <h1>Gestion des Utilisateurs</h1>
        </div>
        <div class="stats">
          <span class="stat">
            <i class="fas fa-users"></i>
            {{ users().length }} utilisateurs
          </span>
          <span class="stat">
            <i class="fas fa-user-shield"></i>
            {{ adminCount() }} admins
          </span>
        </div>
      </div>

      <!-- Liste des utilisateurs -->
      <div class="table-container">
        @if (isLoading()) {
          <div class="loading">
            <i class="fas fa-spinner fa-spin"></i> Chargement...
          </div>
        } @else {
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Téléphone</th>
                <th>Date inscription</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (user of users(); track user.id) {
                <tr [class.admin-row]="user.role === 'admin'">
                  <td>{{ user.id }}</td>
                  <td>
                    <div class="user-info">
                      <div class="avatar" [class.admin-avatar]="user.role === 'admin'">
                        {{ getInitials(user.name) }}
                      </div>
                      <strong>{{ user.name }}</strong>
                    </div>
                  </td>
                  <td>{{ user.email }}</td>
                  <td>
                    @if (user.role === 'admin') {
                      <span class="role-badge admin">
                        <i class="fas fa-shield-alt"></i> Admin
                      </span>
                    } @else {
                      <span class="role-badge user">
                        <i class="fas fa-user"></i> Utilisateur
                      </span>
                    }
                  </td>
                  <td>{{ user.telephone || '-' }}</td>
                  <td>{{ user.dateInscription || '-' }}</td>
                  <td>
                    <div class="actions">
                      <!-- Ne pas permettre de modifier son propre compte admin -->
                      @if (user.id !== currentUserId()) {
                        @if (user.role === 'user') {
                          <button 
                            class="btn-promote" 
                            (click)="promoteToAdmin(user)"
                            title="Promouvoir en admin"
                          >
                            <i class="fas fa-arrow-up"></i>
                          </button>
                        } @else {
                          <button 
                            class="btn-demote" 
                            (click)="demoteToUser(user)"
                            title="Rétrograder en utilisateur"
                          >
                            <i class="fas fa-arrow-down"></i>
                          </button>
                        }
                        <button 
                          class="btn-delete" 
                          (click)="deleteUser(user)"
                          title="Supprimer"
                        >
                          <i class="fas fa-trash"></i>
                        </button>
                      } @else {
                        <span class="current-user">Vous</span>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="empty-message">
                    Aucun utilisateur trouvé.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      <!-- Légende -->
      <div class="legend">
        <h3>Légende des actions</h3>
        <div class="legend-items">
          <div class="legend-item">
            <button class="btn-promote small"><i class="fas fa-arrow-up"></i></button>
            <span>Promouvoir en administrateur</span>
          </div>
          <div class="legend-item">
            <button class="btn-demote small"><i class="fas fa-arrow-down"></i></button>
            <span>Rétrograder en utilisateur</span>
          </div>
          <div class="legend-item">
            <button class="btn-delete small"><i class="fas fa-trash"></i></button>
            <span>Supprimer le compte</span>
          </div>
        </div>
      </div>

      @if (successMessage()) {
        <div class="toast success">
          <i class="fas fa-check-circle"></i>
          {{ successMessage() }}
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-page {
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .back-btn {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: #f0f2f5;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #4a5568;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        background: #e2e8f0;
      }
    }

    h1 {
      font-size: 1.5rem;
      color: #1a365d;
    }

    .stats {
      display: flex;
      gap: 1.5rem;

      .stat {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        color: #4a5568;

        i {
          color: #3182ce;
        }
      }
    }

    .table-container {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      overflow: hidden;
    }

    .loading {
      padding: 3rem;
      text-align: center;
      color: #718096;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;

      th, td {
        padding: 1rem;
        text-align: left;
        border-bottom: 1px solid #e2e8f0;
      }

      th {
        background: #f7fafc;
        font-weight: 600;
        color: #4a5568;
        font-size: 0.85rem;
        text-transform: uppercase;
      }

      tbody tr {
        transition: background 0.2s ease;

        &:hover {
          background: #f7fafc;
        }

        &.admin-row {
          background: #fffaf0;

          &:hover {
            background: #fef3c7;
          }
        }
      }
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #e2e8f0;
      color: #4a5568;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.85rem;

      &.admin-avatar {
        background: linear-gradient(135deg, #d69e2e, #b7791f);
        color: white;
      }
    }

    .role-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.35rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;

      &.admin {
        background: #fef3c7;
        color: #92400e;
      }

      &.user {
        background: #e2e8f0;
        color: #4a5568;
      }
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      align-items: center;

      button {
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .btn-promote {
        background: #d1fae5;
        color: #059669;

        &:hover {
          background: #059669;
          color: white;
        }
      }

      .btn-demote {
        background: #fef3c7;
        color: #d97706;

        &:hover {
          background: #d97706;
          color: white;
        }
      }

      .btn-delete {
        background: #fee2e2;
        color: #dc2626;

        &:hover {
          background: #dc2626;
          color: white;
        }
      }

      .current-user {
        color: #a0aec0;
        font-style: italic;
        font-size: 0.85rem;
      }
    }

    .empty-message {
      text-align: center;
      color: #718096;
      padding: 3rem !important;
    }

    /* Légende */
    .legend {
      margin-top: 2rem;
      padding: 1.5rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);

      h3 {
        font-size: 1rem;
        color: #4a5568;
        margin-bottom: 1rem;
      }

      .legend-items {
        display: flex;
        gap: 2rem;
        flex-wrap: wrap;
      }

      .legend-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.9rem;
        color: #718096;

        button.small {
          width: 28px;
          height: 28px;
          font-size: 0.75rem;
          pointer-events: none;
        }
      }
    }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      animation: slideIn 0.3s ease;
      z-index: 1000;

      &.success {
        background: #c6f6d5;
        color: #22543d;
      }
    }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class AdminUsersComponent implements OnInit {
  private adminService = inject(AdminService);
  private authService = inject(AuthService);

  users = signal<AuthUser[]>([]);
  isLoading = signal(true);
  successMessage = signal('');

  // ID de l'utilisateur connecté (pour ne pas supprimer son propre compte)
  currentUserId = signal<number | string | undefined>(undefined);

  // Nombre d'admins
  adminCount = signal(0);

  ngOnInit(): void {
    this.currentUserId.set(this.authService.currentUser()?.id);
    this.loadUsers();
  }

  loadUsers(): void {
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.adminCount.set(data.filter(u => u.role === 'admin').length);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading.set(false);
      }
    });
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  promoteToAdmin(user: AuthUser): void {
    if (confirm(`Promouvoir "${user.name}" en administrateur ?`)) {
      this.adminService.changeUserRole(user.id!, 'admin').subscribe({
        next: () => {
          this.showSuccess(`${user.name} est maintenant administrateur`);
          this.loadUsers();
        },
        error: (err) => console.error('Erreur:', err)
      });
    }
  }

  demoteToUser(user: AuthUser): void {
    if (confirm(`Rétrograder "${user.name}" en utilisateur simple ?`)) {
      this.adminService.changeUserRole(user.id!, 'user').subscribe({
        next: () => {
          this.showSuccess(`${user.name} est maintenant utilisateur`);
          this.loadUsers();
        },
        error: (err) => console.error('Erreur:', err)
      });
    }
  }

  deleteUser(user: AuthUser): void {
    if (confirm(`⚠️ Supprimer définitivement le compte de "${user.name}" ?`)) {
      this.adminService.deleteUser(user.id!).subscribe({
        next: () => {
          this.showSuccess('Utilisateur supprimé');
          this.loadUsers();
        },
        error: (err) => console.error('Erreur:', err)
      });
    }
  }

  showSuccess(message: string): void {
    this.successMessage.set(message);
    setTimeout(() => this.successMessage.set(''), 3000);
  }
}
