/**
 * GESTION DES COMMANDES - Page Admin
 * ===================================
 * Interface complète pour gérer les commandes clients:
 * - Liste de toutes les commandes avec filtres
 * - Modification du statut des commandes
 * - Détail d'une commande
 * - Suppression de commandes
 */

import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';

@Component({
  selector: 'app-admin-commandes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe, CurrencyPipe],
  template: `
    <div class="admin-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <a routerLink="/admin" class="back-btn">
            <i class="fas fa-arrow-left"></i>
          </a>
          <h1>Gestion des Commandes</h1>
        </div>
        <div class="header-stats">
          <span class="stat">
            <i class="fas fa-shopping-bag"></i>
            {{ commandes().length }} commandes
          </span>
          <span class="stat warning">
            <i class="fas fa-clock"></i>
            {{ commandesEnAttente() }} en attente
          </span>
        </div>
      </div>

      <!-- Filtres -->
      <div class="filters-bar">
        <div class="filter-group">
          <label>Statut:</label>
          <select [(ngModel)]="filterStatus" (change)="applyFilters()">
            <option value="">Tous les statuts</option>
            @for (status of statusList; track status) {
              <option [value]="status">{{ status }}</option>
            }
          </select>
        </div>
        <div class="filter-group">
          <label>Recherche:</label>
          <input type="text" [(ngModel)]="searchTerm" (input)="applyFilters()" 
                 placeholder="Client, email, n° commande...">
        </div>
        <button class="refresh-btn" (click)="loadCommandes()">
          <i class="fas fa-sync-alt"></i> Actualiser
        </button>
      </div>

      <!-- Loading -->
      @if (isLoading()) {
        <div class="loading">
          <i class="fas fa-spinner fa-spin"></i> Chargement...
        </div>
      }

      <!-- Liste des commandes -->
      @if (!isLoading()) {
        <div class="orders-list">
          @for (order of filteredCommandes(); track order.id) {
            <div class="order-card" [class.expanded]="expandedOrder() === order.id">
              <!-- En-tête de la commande -->
              <div class="order-header" (click)="toggleExpand(order.id)">
                <div class="order-info">
                  <span class="order-id">#{{ order.id }}</span>
                  <span class="order-date">{{ order.dateCommande | date:'dd/MM/yyyy HH:mm' }}</span>
                </div>
                <div class="client-info">
                  <strong>{{ order.clientName }}</strong>
                  <span>{{ order.clientEmail }}</span>
                </div>
                <div class="order-total">
                  {{ order.total | currency:'TND':'symbol':'1.2-2' }}
                </div>
                <div class="order-status">
                  <span class="status-badge" [class]="getStatusClass(order.status)">
                    {{ order.status }}
                  </span>
                </div>
                <div class="expand-icon">
                  <i class="fas" [class.fa-chevron-down]="expandedOrder() !== order.id" 
                     [class.fa-chevron-up]="expandedOrder() === order.id"></i>
                </div>
              </div>

              <!-- Détails de la commande (expandable) -->
              @if (expandedOrder() === order.id) {
                <div class="order-details">
                  <!-- Articles -->
                  <div class="section">
                    <h4><i class="fas fa-box"></i> Articles commandés</h4>
                    <table class="items-table">
                      <thead>
                        <tr>
                          <th>Produit</th>
                          <th>Type</th>
                          <th>Prix unitaire</th>
                          <th>Quantité</th>
                          <th>Sous-total</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (item of order.items; track item.productId) {
                          <tr>
                            <td class="product-cell">
                              <img [src]="item.image" [alt]="item.nom">
                              <span>{{ item.nom }}</span>
                            </td>
                            <td>
                              <span class="type-badge" [class.livre]="item.productType === 'livre'">
                                {{ item.productType === 'livre' ? 'Livre' : 'Fourniture' }}
                              </span>
                            </td>
                            <td>{{ item.prix | currency:'TND':'symbol':'1.2-2' }}</td>
                            <td>{{ item.quantite }}</td>
                            <td>{{ item.prix * item.quantite | currency:'TND':'symbol':'1.2-2' }}</td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>

                  <!-- Livraison -->
                  <div class="section">
                    <h4><i class="fas fa-truck"></i> Adresse de livraison</h4>
                    <div class="address-info">
                      <p>{{ order.adresseLivraison.rue }}</p>
                      <p>{{ order.adresseLivraison.codePostal }} {{ order.adresseLivraison.ville }}</p>
                      <p>{{ order.adresseLivraison.pays }}</p>
                      <p><i class="fas fa-phone"></i> {{ order.adresseLivraison.telephone }}</p>
                    </div>
                  </div>

                  <!-- Paiement -->
                  <div class="section">
                    <h4><i class="fas fa-credit-card"></i> Paiement</h4>
                    <p class="payment-method">
                      @switch (order.methodePaiement) {
                        @case ('carte') { <i class="fas fa-credit-card"></i> Carte bancaire }
                        @case ('especes') { <i class="fas fa-money-bill"></i> Espèces à la livraison }
                        @case ('virement') { <i class="fas fa-university"></i> Virement bancaire }
                      }
                    </p>
                  </div>

                  <!-- Notes -->
                  @if (order.notes) {
                    <div class="section">
                      <h4><i class="fas fa-sticky-note"></i> Notes</h4>
                      <p class="notes">{{ order.notes }}</p>
                    </div>
                  }

                  <!-- Actions -->
                  <div class="order-actions">
                    <div class="status-update">
                      <label>Changer le statut:</label>
                      <select [(ngModel)]="newStatus" (change)="updateStatus(order)">
                        <option value="">-- Sélectionner --</option>
                        @for (status of statusList; track status) {
                          <option [value]="status" [disabled]="status === order.status">{{ status }}</option>
                        }
                      </select>
                    </div>
                    <div class="notes-update">
                      <input type="text" [(ngModel)]="newNote" placeholder="Ajouter une note...">
                      <button class="note-btn" (click)="addNote(order)" [disabled]="!newNote">
                        <i class="fas fa-plus"></i>
                      </button>
                    </div>
                    <button class="delete-btn" (click)="deleteOrder(order)">
                      <i class="fas fa-trash"></i> Supprimer
                    </button>
                  </div>
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state">
              <i class="fas fa-inbox"></i>
              <p>Aucune commande trouvée</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-page {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
      min-height: 100vh;
      background: #f8fafc;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      background: white;
      padding: 20px 25px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .back-btn {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: #f1f5f9;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      text-decoration: none;
      transition: all 0.2s;

      &:hover {
        background: #e2e8f0;
        color: #1a365d;
      }
    }

    h1 {
      margin: 0;
      color: #1a365d;
      font-size: 1.5rem;
    }

    .header-stats {
      display: flex;
      gap: 20px;
    }

    .stat {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: #e8f5e9;
      color: #2e7d32;
      border-radius: 20px;
      font-weight: 500;

      &.warning {
        background: #fff3e0;
        color: #e65100;
      }
    }

    .filters-bar {
      display: flex;
      gap: 20px;
      align-items: center;
      background: white;
      padding: 15px 20px;
      border-radius: 12px;
      margin-bottom: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      flex-wrap: wrap;
    }

    .filter-group {
      display: flex;
      align-items: center;
      gap: 10px;

      label {
        font-weight: 500;
        color: #64748b;
      }

      select, input {
        padding: 8px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        min-width: 180px;

        &:focus {
          outline: none;
          border-color: #3b82f6;
        }
      }
    }

    .refresh-btn {
      margin-left: auto;
      padding: 8px 16px;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: background 0.2s;

      &:hover {
        background: #2563eb;
      }
    }

    .loading {
      text-align: center;
      padding: 60px;
      color: #64748b;
      font-size: 1.1rem;
    }

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .order-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      overflow: hidden;
      transition: all 0.3s;

      &.expanded {
        box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      }
    }

    .order-header {
      display: grid;
      grid-template-columns: 150px 1fr 120px 150px 40px;
      align-items: center;
      padding: 20px;
      cursor: pointer;
      transition: background 0.2s;
      gap: 20px;

      &:hover {
        background: #f8fafc;
      }
    }

    .order-info {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .order-id {
        font-weight: 700;
        color: #1a365d;
        font-size: 1.1rem;
      }

      .order-date {
        font-size: 0.85rem;
        color: #64748b;
      }
    }

    .client-info {
      display: flex;
      flex-direction: column;
      gap: 2px;

      strong {
        color: #1a365d;
      }

      span {
        font-size: 0.9rem;
        color: #64748b;
      }
    }

    .order-total {
      font-weight: 700;
      font-size: 1.1rem;
      color: #059669;
    }

    .status-badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
      text-align: center;

      &.en-attente {
        background: #fef3c7;
        color: #d97706;
      }
      &.confirmee {
        background: #dbeafe;
        color: #2563eb;
      }
      &.en-preparation {
        background: #e0e7ff;
        color: #4f46e5;
      }
      &.expediee {
        background: #d1fae5;
        color: #059669;
      }
      &.livree {
        background: #dcfce7;
        color: #16a34a;
      }
      &.annulee {
        background: #fee2e2;
        color: #dc2626;
      }
    }

    .expand-icon {
      color: #94a3b8;
    }

    .order-details {
      padding: 0 20px 20px;
      border-top: 1px solid #e2e8f0;
      animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .section {
      margin-top: 20px;

      h4 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
        color: #475569;
        font-size: 0.95rem;

        i {
          color: #3b82f6;
        }
      }
    }

    .items-table {
      width: 100%;
      border-collapse: collapse;

      th, td {
        padding: 12px;
        text-align: left;
        border-bottom: 1px solid #e2e8f0;
      }

      th {
        background: #f8fafc;
        font-weight: 600;
        color: #64748b;
        font-size: 0.85rem;
        text-transform: uppercase;
      }

      .product-cell {
        display: flex;
        align-items: center;
        gap: 12px;

        img {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }
      }

      .type-badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 0.8rem;
        background: #e0e7ff;
        color: #4f46e5;

        &.livre {
          background: #fef3c7;
          color: #d97706;
        }
      }
    }

    .address-info {
      background: #f8fafc;
      padding: 15px;
      border-radius: 8px;
      line-height: 1.6;

      p {
        margin: 4px 0;
      }

      i {
        color: #3b82f6;
        margin-right: 8px;
      }
    }

    .payment-method {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: #f8fafc;
      border-radius: 8px;
      width: fit-content;

      i {
        color: #3b82f6;
      }
    }

    .notes {
      background: #fffbeb;
      padding: 12px 16px;
      border-radius: 8px;
      border-left: 4px solid #fbbf24;
      font-style: italic;
    }

    .order-actions {
      display: flex;
      gap: 20px;
      align-items: center;
      margin-top: 25px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      flex-wrap: wrap;
    }

    .status-update {
      display: flex;
      align-items: center;
      gap: 10px;

      label {
        font-weight: 500;
        color: #64748b;
      }

      select {
        padding: 8px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        min-width: 180px;
      }
    }

    .notes-update {
      display: flex;
      gap: 8px;

      input {
        padding: 8px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        width: 250px;
      }

      .note-btn {
        padding: 8px 12px;
        background: #10b981;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;

        &:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }
      }
    }

    .delete-btn {
      margin-left: auto;
      padding: 8px 16px;
      background: #fee2e2;
      color: #dc2626;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;

      &:hover {
        background: #dc2626;
        color: white;
      }
    }

    .empty-state {
      text-align: center;
      padding: 60px;
      color: #94a3b8;

      i {
        font-size: 4rem;
        margin-bottom: 20px;
      }

      p {
        font-size: 1.1rem;
      }
    }

    @media (max-width: 1024px) {
      .order-header {
        grid-template-columns: 1fr 1fr;
        gap: 15px;
      }

      .expand-icon {
        grid-column: span 2;
        text-align: center;
      }
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .filters-bar {
        flex-direction: column;
      }

      .filter-group {
        width: 100%;

        select, input {
          flex: 1;
        }
      }

      .order-header {
        grid-template-columns: 1fr;
      }

      .order-actions {
        flex-direction: column;
      }

      .notes-update input {
        width: 100%;
      }

      .delete-btn {
        margin-left: 0;
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class AdminCommandesComponent implements OnInit {
  private orderService = inject(OrderService);

  // State
  commandes = signal<Order[]>([]);
  filteredCommandes = signal<Order[]>([]);
  isLoading = signal(false);
  expandedOrder = signal<number | null>(null);

  // Filtres
  filterStatus = '';
  searchTerm = '';

  // Actions
  newStatus = '';
  newNote = '';

  // Liste des statuts
  statusList = Object.values(OrderStatus);

  // Stats
  commandesEnAttente = computed(() => 
    this.commandes().filter(c => c.status === OrderStatus.EN_ATTENTE).length
  );

  ngOnInit(): void {
    this.loadCommandes();
  }

  loadCommandes(): void {
    this.isLoading.set(true);
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        // Trier par date décroissante
        const sorted = data.sort((a, b) => 
          new Date(b.dateCommande).getTime() - new Date(a.dateCommande).getTime()
        );
        this.commandes.set(sorted);
        this.applyFilters();
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  applyFilters(): void {
    let result = [...this.commandes()];

    // Filtre par statut
    if (this.filterStatus) {
      result = result.filter(c => c.status === this.filterStatus);
    }

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(c => 
        c.clientName.toLowerCase().includes(term) ||
        c.clientEmail.toLowerCase().includes(term) ||
        c.id.toString().includes(term)
      );
    }

    this.filteredCommandes.set(result);
  }

  toggleExpand(orderId: number): void {
    if (this.expandedOrder() === orderId) {
      this.expandedOrder.set(null);
    } else {
      this.expandedOrder.set(orderId);
      this.newStatus = '';
      this.newNote = '';
    }
  }

  getStatusClass(status: string): string {
    return status.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-');
  }

  updateStatus(order: Order): void {
    if (!this.newStatus || this.newStatus === order.status) return;

    this.orderService.updateOrderStatus(order.id, this.newStatus as OrderStatus).subscribe({
      next: () => {
        this.loadCommandes();
        this.newStatus = '';
        alert('Statut mis à jour avec succès!');
      },
      error: () => alert('Erreur lors de la mise à jour')
    });
  }

  addNote(order: Order): void {
    if (!this.newNote.trim()) return;

    const updatedNotes = order.notes 
      ? `${order.notes}\n[${new Date().toLocaleDateString()}] ${this.newNote}`
      : `[${new Date().toLocaleDateString()}] ${this.newNote}`;

    this.orderService.updateOrder(order.id, { notes: updatedNotes }).subscribe({
      next: () => {
        this.loadCommandes();
        this.newNote = '';
        alert('Note ajoutée!');
      },
      error: () => alert('Erreur lors de l\'ajout de la note')
    });
  }

  deleteOrder(order: Order): void {
    if (!confirm(`Supprimer la commande #${order.id} de ${order.clientName}?`)) return;

    this.orderService.deleteOrder(order.id).subscribe({
      next: () => {
        this.loadCommandes();
        alert('Commande supprimée');
      },
      error: () => alert('Erreur lors de la suppression')
    });
  }
}
