/**
 * GESTION DES LIVRES - Page Admin
 * ================================
 * Interface CRUD complète pour gérer les livres:
 * - Liste de tous les livres
 * - Ajout de nouveau livre
 * - Modification d'un livre
 * - Suppression d'un livre
 */

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { Livre, Categorie, GenreLivre } from '../../models';

@Component({
  selector: 'app-admin-livres',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="admin-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <a routerLink="/admin" class="back-btn">
            <i class="fas fa-arrow-left"></i>
          </a>
          <h1>Gestion des Livres</h1>
        </div>
        <button class="btn-add" (click)="openForm()">
          <i class="fas fa-plus"></i>
          Ajouter un livre
        </button>
      </div>

      <!-- Modal Form -->
      @if (showForm()) {
        <div class="modal-overlay" (click)="closeForm()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ editingLivre() ? 'Modifier le livre' : 'Ajouter un livre' }}</h2>
              <button class="close-btn" (click)="closeForm()">
                <i class="fas fa-times"></i>
              </button>
            </div>

            <form class="livre-form" (ngSubmit)="saveLivre()">
              <div class="form-grid">
                <!-- Nom -->
                <div class="form-group full-width">
                  <label>Nom du livre *</label>
                  <input type="text" [(ngModel)]="formData.nom" name="nom" required>
                </div>

                <!-- Auteur -->
                <div class="form-group">
                  <label>Auteur *</label>
                  <input type="text" [(ngModel)]="formData.auteur" name="auteur" required>
                </div>

                <!-- Editeur -->
                <div class="form-group">
                  <label>Éditeur</label>
                  <input type="text" [(ngModel)]="formData.editeur" name="editeur">
                </div>

                <!-- Prix -->
                <div class="form-group">
                  <label>Prix (TND) *</label>
                  <input type="number" [(ngModel)]="formData.prix" name="prix" min="0" step="0.01" required>
                </div>

                <!-- Stock -->
                <div class="form-group">
                  <label>Stock *</label>
                  <input type="number" [(ngModel)]="formData.stock" name="stock" min="0" required>
                </div>

                <!-- Genre -->
                <div class="form-group">
                  <label>Genre</label>
                  <select [(ngModel)]="formData.genre" name="genre">
                    <option value="">Sélectionner...</option>
                    <option value="Roman">Roman</option>
                    <option value="Jeunesse">Jeunesse</option>
                    <option value="Scolaire">Scolaire</option>
                    <option value="Science-fiction">Science-fiction</option>
                    <option value="Informatique">Informatique</option>
                    <option value="Histoire">Histoire</option>
                    <option value="Philosophie">Philosophie</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <!-- Langue -->
                <div class="form-group">
                  <label>Langue</label>
                  <select [(ngModel)]="formData.langue" name="langue">
                    <option value="Français">Français</option>
                    <option value="Arabe">Arabe</option>
                    <option value="Anglais">Anglais</option>
                  </select>
                </div>

                <!-- ISBN -->
                <div class="form-group">
                  <label>ISBN</label>
                  <input type="text" [(ngModel)]="formData.isbn" name="isbn">
                </div>

                <!-- Nombre de pages -->
                <div class="form-group">
                  <label>Nombre de pages</label>
                  <input type="number" [(ngModel)]="formData.nombrePages" name="nombrePages" min="1">
                </div>

                <!-- Année -->
                <div class="form-group">
                  <label>Année de publication</label>
                  <input type="number" [(ngModel)]="formData.anneePublication" name="anneePublication" min="1900" max="2025">
                </div>

                <!-- Image URL -->
                <div class="form-group full-width">
                  <label>URL de l'image</label>
                  <input type="url" [(ngModel)]="formData.image" name="image" placeholder="https://...">
                </div>

                <!-- Description -->
                <div class="form-group full-width">
                  <label>Description</label>
                  <textarea [(ngModel)]="formData.description" name="description" rows="3"></textarea>
                </div>

                <!-- Promotion -->
                <div class="form-group">
                  <label class="checkbox-label">
                    <input type="checkbox" [(ngModel)]="formData.enPromotion" name="enPromotion">
                    En promotion
                  </label>
                </div>

                <!-- Prix promo -->
                @if (formData.enPromotion) {
                  <div class="form-group">
                    <label>Prix promo (TND)</label>
                    <input type="number" [(ngModel)]="formData.prixPromo" name="prixPromo" min="0" step="0.01">
                  </div>
                }
              </div>

              <div class="form-actions">
                <button type="button" class="btn-cancel" (click)="closeForm()">Annuler</button>
                <button type="submit" class="btn-save" [disabled]="isSaving()">
                  @if (isSaving()) {
                    <i class="fas fa-spinner fa-spin"></i> Enregistrement...
                  } @else {
                    <i class="fas fa-save"></i> Enregistrer
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      }

      <!-- Liste des livres -->
      <div class="table-container">
        @if (isLoading()) {
          <div class="loading">
            <i class="fas fa-spinner fa-spin"></i> Chargement...
          </div>
        } @else {
          <table class="data-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Nom</th>
                <th>Auteur</th>
                <th>Genre</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Promo</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (livre of livres(); track livre.id) {
                <tr>
                  <td>
                    <img [src]="livre.image" [alt]="livre.nom" class="product-img">
                  </td>
                  <td>
                    <strong>{{ livre.nom }}</strong>
                  </td>
                  <td>{{ livre.auteur }}</td>
                  <td>
                    <span class="badge">{{ livre.genre }}</span>
                  </td>
                  <td>
                    @if (livre.enPromotion) {
                      <span class="old-price">{{ livre.prix }} TND</span>
                      <span class="promo-price">{{ livre.prixPromo }} TND</span>
                    } @else {
                      {{ livre.prix }} TND
                    }
                  </td>
                  <td>
                    <span [class.low-stock]="livre.stock < 10">{{ livre.stock }}</span>
                  </td>
                  <td>
                    @if (livre.enPromotion) {
                      <span class="promo-badge">Oui</span>
                    } @else {
                      <span class="no-promo">Non</span>
                    }
                  </td>
                  <td>
                    <div class="actions">
                      <button class="btn-edit" (click)="editLivre(livre)" title="Modifier">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-delete" (click)="deleteLivre(livre)" title="Supprimer">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="8" class="empty-message">
                    Aucun livre trouvé. Ajoutez votre premier livre !
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>

      <!-- Message de succès -->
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

    /* Header */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;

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
    }

    .btn-add {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #38a169, #2f855a);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(56, 161, 105, 0.3);
      }
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      width: 100%;
      max-width: 700px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #e2e8f0;

      h2 {
        font-size: 1.25rem;
        color: #1a365d;
      }

      .close-btn {
        width: 36px;
        height: 36px;
        border-radius: 8px;
        border: none;
        background: #f0f2f5;
        cursor: pointer;
        transition: background 0.3s ease;

        &:hover {
          background: #e2e8f0;
        }
      }
    }

    /* Form */
    .livre-form {
      padding: 1.5rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      &.full-width {
        grid-column: 1 / -1;
      }

      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 500;
        color: #4a5568;
        font-size: 0.9rem;
      }

      input, select, textarea {
        width: 100%;
        padding: 0.75rem;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
        box-sizing: border-box;

        &:focus {
          outline: none;
          border-color: #3182ce;
        }
      }

      textarea {
        resize: vertical;
      }

      .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;

        input[type="checkbox"] {
          width: auto;
        }
      }
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    .btn-cancel {
      padding: 0.75rem 1.5rem;
      background: #f0f2f5;
      color: #4a5568;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.3s ease;

      &:hover {
        background: #e2e8f0;
      }
    }

    .btn-save {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #3182ce, #2b6cb0);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(49, 130, 206, 0.3);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    /* Table */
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
      }
    }

    .product-img {
      width: 50px;
      height: 60px;
      object-fit: cover;
      border-radius: 4px;
    }

    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: #e2e8f0;
      color: #4a5568;
      border-radius: 20px;
      font-size: 0.8rem;
    }

    .old-price {
      text-decoration: line-through;
      color: #a0aec0;
      margin-right: 0.5rem;
    }

    .promo-price {
      color: #e53e3e;
      font-weight: 600;
    }

    .low-stock {
      color: #e53e3e;
      font-weight: 600;
    }

    .promo-badge {
      background: #fed7d7;
      color: #e53e3e;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .no-promo {
      color: #a0aec0;
    }

    .actions {
      display: flex;
      gap: 0.5rem;

      button {
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;

        &.btn-edit {
          background: #ebf8ff;
          color: #3182ce;

          &:hover {
            background: #3182ce;
            color: white;
          }
        }

        &.btn-delete {
          background: #fff5f5;
          color: #e53e3e;

          &:hover {
            background: #e53e3e;
            color: white;
          }
        }
      }
    }

    .empty-message {
      text-align: center;
      color: #718096;
      padding: 3rem !important;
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

      &.success {
        background: #c6f6d5;
        color: #22543d;
      }
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class AdminLivresComponent implements OnInit {
  private adminService = inject(AdminService);
  private route = inject(ActivatedRoute);

  livres = signal<Livre[]>([]);
  isLoading = signal(true);
  showForm = signal(false);
  isSaving = signal(false);
  editingLivre = signal<Livre | null>(null);
  successMessage = signal('');

  formData: Partial<Livre> = this.getEmptyForm();

  ngOnInit(): void {
    this.loadLivres();
    
    // Vérifier si on doit ouvrir le formulaire
    this.route.queryParams.subscribe(params => {
      if (params['action'] === 'new') {
        this.openForm();
      }
    });
  }

  loadLivres(): void {
    this.adminService.getAllLivres().subscribe({
      next: (data) => {
        this.livres.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.isLoading.set(false);
      }
    });
  }

  getEmptyForm(): Partial<Livre> {
    return {
      nom: '',
      auteur: '',
      editeur: '',
      description: '',
      prix: 0,
      stock: 0,
      image: '',
      categorie: Categorie.LIVRES,
      genre: GenreLivre.ROMAN,
      langue: 'Français',
      isbn: '',
      nombrePages: 0,
      anneePublication: new Date().getFullYear(),
      enPromotion: false,
      prixPromo: 0,
      dateAjout: new Date()
    };
  }

  openForm(): void {
    this.formData = this.getEmptyForm();
    this.editingLivre.set(null);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingLivre.set(null);
  }

  editLivre(livre: Livre): void {
    this.formData = { ...livre };
    this.editingLivre.set(livre);
    this.showForm.set(true);
  }

  saveLivre(): void {
    if (!this.formData.nom || !this.formData.auteur || !this.formData.prix) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }

    this.isSaving.set(true);

    if (this.editingLivre()) {
      // Mise à jour
      this.adminService.updateLivre(this.editingLivre()!.id, this.formData).subscribe({
        next: () => {
          this.showSuccess('Livre modifié avec succès');
          this.loadLivres();
          this.closeForm();
          this.isSaving.set(false);
        },
        error: (err) => {
          console.error('Erreur:', err);
          this.isSaving.set(false);
        }
      });
    } else {
      // Création
      this.adminService.createLivre(this.formData as Omit<Livre, 'id'>).subscribe({
        next: () => {
          this.showSuccess('Livre ajouté avec succès');
          this.loadLivres();
          this.closeForm();
          this.isSaving.set(false);
        },
        error: (err) => {
          console.error('Erreur:', err);
          this.isSaving.set(false);
        }
      });
    }
  }

  deleteLivre(livre: Livre): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${livre.nom}" ?`)) {
      this.adminService.deleteLivre(livre.id).subscribe({
        next: () => {
          this.showSuccess('Livre supprimé');
          this.loadLivres();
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
