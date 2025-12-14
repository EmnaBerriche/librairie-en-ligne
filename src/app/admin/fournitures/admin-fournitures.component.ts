/**
 * GESTION DES FOURNITURES - Page Admin
 * =====================================
 * Interface CRUD pour gérer les fournitures scolaires
 */

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { Fourniture, Categorie } from '../../models';

@Component({
  selector: 'app-admin-fournitures',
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
          <h1>Gestion des Fournitures</h1>
        </div>
        <button class="btn-add" (click)="openForm()">
          <i class="fas fa-plus"></i>
          Ajouter une fourniture
        </button>
      </div>

      <!-- Modal Form -->
      @if (showForm()) {
        <div class="modal-overlay" (click)="closeForm()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ editingItem() ? 'Modifier la fourniture' : 'Ajouter une fourniture' }}</h2>
              <button class="close-btn" (click)="closeForm()">
                <i class="fas fa-times"></i>
              </button>
            </div>

            <form class="item-form" (ngSubmit)="saveItem()">
              <div class="form-grid">
                <!-- Nom -->
                <div class="form-group full-width">
                  <label>Nom du produit *</label>
                  <input type="text" [(ngModel)]="formData.nom" name="nom" required>
                </div>

                <!-- Marque -->
                <div class="form-group">
                  <label>Marque *</label>
                  <input type="text" [(ngModel)]="formData.marque" name="marque" required>
                </div>

                <!-- Catégorie -->
                <div class="form-group">
                  <label>Catégorie</label>
                  <select [(ngModel)]="formData.categorie" name="categorie">
                    <option value="Fournitures">Fournitures</option>
                    <option value="Écriture">Écriture</option>
                    <option value="Papeterie">Papeterie</option>
                    <option value="Rangement">Rangement</option>
                    <option value="Art et Loisirs">Art et Loisirs</option>
                    <option value="Bureau">Bureau</option>
                  </select>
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

                <!-- Couleur -->
                <div class="form-group">
                  <label>Couleur</label>
                  <input type="text" [(ngModel)]="formData.couleur" name="couleur">
                </div>

                <!-- Matière -->
                <div class="form-group">
                  <label>Matière</label>
                  <input type="text" [(ngModel)]="formData.materiau" name="materiau">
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

      <!-- Liste des fournitures -->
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
                <th>Marque</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Promo</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (item of fournitures(); track item.id) {
                <tr>
                  <td>
                    <img [src]="item.image" [alt]="item.nom" class="product-img">
                  </td>
                  <td><strong>{{ item.nom }}</strong></td>
                  <td>{{ item.marque }}</td>
                  <td><span class="badge">{{ item.categorie }}</span></td>
                  <td>
                    @if (item.enPromotion) {
                      <span class="old-price">{{ item.prix }} TND</span>
                      <span class="promo-price">{{ item.prixPromo }} TND</span>
                    } @else {
                      {{ item.prix }} TND
                    }
                  </td>
                  <td>
                    <span [class.low-stock]="item.stock < 10">{{ item.stock }}</span>
                  </td>
                  <td>
                    @if (item.enPromotion) {
                      <span class="promo-badge">Oui</span>
                    } @else {
                      <span class="no-promo">Non</span>
                    }
                  </td>
                  <td>
                    <div class="actions">
                      <button class="btn-edit" (click)="editItem(item)" title="Modifier">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-delete" (click)="deleteItem(item)" title="Supprimer">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="8" class="empty-message">
                    Aucune fourniture trouvée.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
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
    .admin-page { padding: 2rem; max-width: 1400px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .header-left { display: flex; align-items: center; gap: 1rem; }
    .back-btn { width: 40px; height: 40px; border-radius: 8px; background: #f0f2f5; display: flex; align-items: center; justify-content: center; color: #4a5568; text-decoration: none; transition: all 0.3s ease; }
    .back-btn:hover { background: #e2e8f0; }
    .page-header h1 { font-size: 1.5rem; color: #1a365d; }
    .btn-add { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #38a169, #2f855a); color: white; border: none; border-radius: 8px; font-weight: 500; cursor: pointer; transition: all 0.3s ease; }
    .btn-add:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(56, 161, 105, 0.3); }
    
    .modal-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 1rem; }
    .modal-content { background: white; border-radius: 16px; width: 100%; max-width: 700px; max-height: 90vh; overflow-y: auto; }
    .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border-bottom: 1px solid #e2e8f0; }
    .modal-header h2 { font-size: 1.25rem; color: #1a365d; }
    .close-btn { width: 36px; height: 36px; border-radius: 8px; border: none; background: #f0f2f5; cursor: pointer; }
    
    .item-form { padding: 1.5rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { &.full-width { grid-column: 1 / -1; } }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #4a5568; font-size: 0.9rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; box-sizing: border-box; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: #3182ce; }
    .checkbox-label { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
    .checkbox-label input[type="checkbox"] { width: auto; }
    
    .form-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid #e2e8f0; }
    .btn-cancel { padding: 0.75rem 1.5rem; background: #f0f2f5; color: #4a5568; border: none; border-radius: 8px; font-weight: 500; cursor: pointer; }
    .btn-save { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.5rem; background: linear-gradient(135deg, #3182ce, #2b6cb0); color: white; border: none; border-radius: 8px; font-weight: 500; cursor: pointer; }
    .btn-save:disabled { opacity: 0.6; cursor: not-allowed; }
    
    .table-container { background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); overflow: hidden; }
    .loading { padding: 3rem; text-align: center; color: #718096; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #e2e8f0; }
    .data-table th { background: #f7fafc; font-weight: 600; color: #4a5568; font-size: 0.85rem; text-transform: uppercase; }
    .data-table tbody tr:hover { background: #f7fafc; }
    
    .product-img { width: 50px; height: 50px; object-fit: cover; border-radius: 4px; }
    .badge { display: inline-block; padding: 0.25rem 0.75rem; background: #e2e8f0; color: #4a5568; border-radius: 20px; font-size: 0.8rem; }
    .old-price { text-decoration: line-through; color: #a0aec0; margin-right: 0.5rem; }
    .promo-price { color: #e53e3e; font-weight: 600; }
    .low-stock { color: #e53e3e; font-weight: 600; }
    .promo-badge { background: #fed7d7; color: #e53e3e; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem; }
    .no-promo { color: #a0aec0; }
    
    .actions { display: flex; gap: 0.5rem; }
    .actions button { width: 36px; height: 36px; border: none; border-radius: 8px; cursor: pointer; }
    .btn-edit { background: #ebf8ff; color: #3182ce; }
    .btn-edit:hover { background: #3182ce; color: white; }
    .btn-delete { background: #fff5f5; color: #e53e3e; }
    .btn-delete:hover { background: #e53e3e; color: white; }
    
    .empty-message { text-align: center; color: #718096; padding: 3rem !important; }
    .toast { position: fixed; bottom: 2rem; right: 2rem; padding: 1rem 1.5rem; border-radius: 8px; display: flex; align-items: center; gap: 0.75rem; }
    .toast.success { background: #c6f6d5; color: #22543d; }
  `]
})
export class AdminFournituresComponent implements OnInit {
  private adminService = inject(AdminService);
  private route = inject(ActivatedRoute);

  fournitures = signal<Fourniture[]>([]);
  isLoading = signal(true);
  showForm = signal(false);
  isSaving = signal(false);
  editingItem = signal<Fourniture | null>(null);
  successMessage = signal('');

  formData: Partial<Fourniture> = this.getEmptyForm();

  ngOnInit(): void {
    this.loadItems();
    this.route.queryParams.subscribe(params => {
      if (params['action'] === 'new') this.openForm();
    });
  }

  loadItems(): void {
    this.adminService.getAllFournitures().subscribe({
      next: (data) => { this.fournitures.set(data); this.isLoading.set(false); },
      error: () => this.isLoading.set(false)
    });
  }

  getEmptyForm(): Partial<Fourniture> {
    return {
      nom: '', marque: '', description: '', prix: 0, stock: 0, image: '',
      categorie: Categorie.FOURNITURES, couleur: '', materiau: '',
      enPromotion: false, prixPromo: 0,
      dateAjout: new Date()
    };
  }

  openForm(): void { this.formData = this.getEmptyForm(); this.editingItem.set(null); this.showForm.set(true); }
  closeForm(): void { this.showForm.set(false); this.editingItem.set(null); }
  editItem(item: Fourniture): void { this.formData = { ...item }; this.editingItem.set(item); this.showForm.set(true); }

  saveItem(): void {
    if (!this.formData.nom || !this.formData.marque || !this.formData.prix) {
      alert('Veuillez remplir les champs obligatoires'); return;
    }
    this.isSaving.set(true);

    const obs = this.editingItem()
      ? this.adminService.updateFourniture(this.editingItem()!.id, this.formData)
      : this.adminService.createFourniture(this.formData as Omit<Fourniture, 'id'>);

    obs.subscribe({
      next: () => {
        this.showSuccess(this.editingItem() ? 'Fourniture modifiée' : 'Fourniture ajoutée');
        this.loadItems(); this.closeForm(); this.isSaving.set(false);
      },
      error: () => this.isSaving.set(false)
    });
  }

  deleteItem(item: Fourniture): void {
    if (confirm(`Supprimer "${item.nom}" ?`)) {
      this.adminService.deleteFourniture(item.id).subscribe({
        next: () => { this.showSuccess('Fourniture supprimée'); this.loadItems(); }
      });
    }
  }

  showSuccess(msg: string): void { this.successMessage.set(msg); setTimeout(() => this.successMessage.set(''), 3000); }
}
