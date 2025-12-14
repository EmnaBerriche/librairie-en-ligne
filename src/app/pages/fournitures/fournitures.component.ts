/**
 * PAGE FOURNITURES - FournituresComponent
 * ========================================
 * Page catalogue des fournitures scolaires
 */

import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Fourniture, Categorie } from '../../models';

@Component({
  selector: 'app-fournitures',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent],
  template: `
    <!-- Bannière de la page -->
    <section class="page-banner">
      <div class="container">
        <h1><i class="fas fa-pencil-ruler"></i> Fournitures Scolaires</h1>
        <p>Tout ce qu'il vous faut pour la rentrée</p>
        <nav class="breadcrumb">
          <a routerLink="/">Accueil</a>
          <span>/</span>
          <span>Fournitures</span>
        </nav>
      </div>
    </section>

    <div class="page-content">
      <div class="container">
        <div class="content-layout">
          <!-- SIDEBAR - Filtres -->
          <aside class="sidebar">
            <div class="filter-section">
              <h3><i class="fas fa-filter"></i> Filtres</h3>
              
              <!-- Filtre par sous-catégorie -->
              <div class="filter-group">
                <h4>Catégorie</h4>
                <div class="filter-options">
                  @for (cat of categories; track cat) {
                    <label class="checkbox-label">
                      <input 
                        type="checkbox" 
                        [value]="cat"
                        [checked]="selectedCategories().includes(cat)"
                        (change)="toggleCategory(cat)"
                      >
                      <span>{{ cat }}</span>
                    </label>
                  }
                </div>
              </div>

              <!-- Filtre par marque -->
              <div class="filter-group">
                <h4>Marque</h4>
                <div class="filter-options">
                  @for (marque of marques(); track marque) {
                    <label class="checkbox-label">
                      <input 
                        type="checkbox" 
                        [value]="marque"
                        [checked]="selectedMarques().includes(marque)"
                        (change)="toggleMarque(marque)"
                      >
                      <span>{{ marque }}</span>
                    </label>
                  }
                </div>
              </div>

              <!-- Filtre par prix -->
              <div class="filter-group">
                <h4>Prix (TND)</h4>
                <div class="price-range">
                  <input 
                    type="number" 
                    [(ngModel)]="minPrice"
                    placeholder="Min"
                    (change)="applyFilters()"
                  >
                  <span>-</span>
                  <input 
                    type="number" 
                    [(ngModel)]="maxPrice"
                    placeholder="Max"
                    (change)="applyFilters()"
                  >
                </div>
              </div>

              <!-- Bouton réinitialiser -->
              <button class="btn-reset" (click)="resetFilters()">
                <i class="fas fa-undo"></i> Réinitialiser
              </button>
            </div>
          </aside>

          <!-- MAIN CONTENT - Liste des fournitures -->
          <main class="main-content">
            <!-- Barre d'outils -->
            <div class="toolbar">
              <div class="results-count">
                <strong>{{ filteredFournitures().length }}</strong> produits trouvés
              </div>
              <div class="sort-options">
                <label>Trier par:</label>
                <select [(ngModel)]="sortBy" (change)="applyFilters()">
                  <option value="nom">Nom A-Z</option>
                  <option value="nom-desc">Nom Z-A</option>
                  <option value="prix">Prix croissant</option>
                  <option value="prix-desc">Prix décroissant</option>
                </select>
              </div>
            </div>

            <!-- Grille des fournitures -->
            <div class="products-grid">
              @for (fourniture of paginatedFournitures(); track fourniture.id) {
                <app-product-card [product]="fourniture"></app-product-card>
              } @empty {
                <div class="no-results">
                  <i class="fas fa-box-open"></i>
                  <h3>Aucune fourniture trouvée</h3>
                  <p>Essayez de modifier vos filtres</p>
                </div>
              }
            </div>

            <!-- Pagination -->
            @if (totalPages() > 1) {
              <div class="pagination">
                <button 
                  class="page-btn" 
                  [disabled]="currentPage() === 1"
                  (click)="changePage(currentPage() - 1)"
                >
                  <i class="fas fa-chevron-left"></i>
                </button>
                
                @for (page of pages(); track page) {
                  <button 
                    class="page-btn" 
                    [class.active]="currentPage() === page"
                    (click)="changePage(page)"
                  >
                    {{ page }}
                  </button>
                }
                
                <button 
                  class="page-btn" 
                  [disabled]="currentPage() === totalPages()"
                  (click)="changePage(currentPage() + 1)"
                >
                  <i class="fas fa-chevron-right"></i>
                </button>
              </div>
            }
          </main>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-banner {
      background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
      color: white;
      padding: 60px 20px;
      text-align: center;
    }

    .page-banner h1 {
      font-size: 2.5rem;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .page-banner p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin-bottom: 20px;
    }

    .breadcrumb {
      display: flex;
      justify-content: center;
      gap: 10px;
      font-size: 0.95rem;
    }

    .breadcrumb a {
      color: #fc8181;
      text-decoration: none;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .page-content {
      padding: 40px 0;
      background: #f7fafc;
      min-height: 60vh;
    }

    .content-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 30px;
    }

    .sidebar {
      position: sticky;
      top: 100px;
      height: fit-content;
    }

    .filter-section {
      background: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    }

    .filter-section h3 {
      color: #1a365d;
      font-size: 1.2rem;
      margin-bottom: 25px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e2e8f0;
    }

    .filter-group {
      margin-bottom: 25px;
    }

    .filter-group h4 {
      color: #4a5568;
      font-size: 1rem;
      margin-bottom: 15px;
    }

    .filter-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 200px;
      overflow-y: auto;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      color: #4a5568;
    }

    .checkbox-label input[type="checkbox"] {
      width: 18px;
      height: 18px;
      accent-color: #e53e3e;
    }

    .price-range {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .price-range input {
      width: 80px;
      padding: 10px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

    .btn-reset {
      width: 100%;
      padding: 12px;
      background: #f7fafc;
      color: #4a5568;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.3s;
    }

    .btn-reset:hover {
      background: #e53e3e;
      color: white;
      border-color: #e53e3e;
    }

    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding: 15px 20px;
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }

    .results-count {
      color: #4a5568;
    }

    .sort-options {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .sort-options select {
      padding: 10px 15px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      cursor: pointer;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 25px;
    }

    .no-results {
      grid-column: 1 / -1;
      text-align: center;
      padding: 60px 20px;
      color: #718096;
    }

    .no-results i {
      font-size: 4rem;
      margin-bottom: 20px;
      color: #cbd5e0;
    }

    .pagination {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 40px;
    }

    .page-btn {
      width: 40px;
      height: 40px;
      border: 1px solid #e2e8f0;
      background: white;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
    }

    .page-btn:hover:not(:disabled) {
      background: #1a365d;
      color: white;
    }

    .page-btn.active {
      background: #e53e3e;
      color: white;
      border-color: #e53e3e;
    }

    .page-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    @media (max-width: 992px) {
      .content-layout {
        grid-template-columns: 1fr;
      }

      .products-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .products-grid {
        grid-template-columns: 1fr;
      }

      .toolbar {
        flex-direction: column;
        gap: 15px;
      }
    }
  `]
})
export class FournituresComponent implements OnInit {
  private productService = inject(ProductService);

  // Catégories disponibles
  categories = [
    Categorie.FOURNITURES,
    Categorie.PAPETERIE,
    Categorie.BUREAUTIQUE,
    Categorie.ART
  ];

  // Signals
  allFournitures = signal<Fourniture[]>([]);
  selectedCategories = signal<Categorie[]>([]);
  selectedMarques = signal<string[]>([]);
  currentPage = signal(1);

  // Filtres
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy = 'nom';
  itemsPerPage = 9;

  // Computed: Liste des marques uniques
  marques = computed(() => {
    const uniqueMarques = new Set(this.allFournitures().map(f => f.marque));
    return Array.from(uniqueMarques).sort();
  });

  // Computed: Fournitures filtrées
  filteredFournitures = computed(() => {
    let result = [...this.allFournitures()];

    if (this.selectedCategories().length > 0) {
      result = result.filter(f => this.selectedCategories().includes(f.categorie as Categorie));
    }

    if (this.selectedMarques().length > 0) {
      result = result.filter(f => this.selectedMarques().includes(f.marque));
    }

    if (this.minPrice !== null) {
      result = result.filter(f => f.prix >= this.minPrice!);
    }

    if (this.maxPrice !== null) {
      result = result.filter(f => f.prix <= this.maxPrice!);
    }

    // Tri
    switch (this.sortBy) {
      case 'nom':
        result.sort((a, b) => a.nom.localeCompare(b.nom));
        break;
      case 'nom-desc':
        result.sort((a, b) => b.nom.localeCompare(a.nom));
        break;
      case 'prix':
        result.sort((a, b) => a.prix - b.prix);
        break;
      case 'prix-desc':
        result.sort((a, b) => b.prix - a.prix);
        break;
    }

    return result;
  });

  totalPages = computed(() => Math.ceil(this.filteredFournitures().length / this.itemsPerPage));

  paginatedFournitures = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.filteredFournitures().slice(start, start + this.itemsPerPage);
  });

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit(): void {
    this.productService.getFournitures().subscribe(fournitures => {
      this.allFournitures.set(fournitures);
    });
  }

  toggleCategory(cat: Categorie): void {
    const current = this.selectedCategories();
    if (current.includes(cat)) {
      this.selectedCategories.set(current.filter(c => c !== cat));
    } else {
      this.selectedCategories.set([...current, cat]);
    }
    this.currentPage.set(1);
  }

  toggleMarque(marque: string): void {
    const current = this.selectedMarques();
    if (current.includes(marque)) {
      this.selectedMarques.set(current.filter(m => m !== marque));
    } else {
      this.selectedMarques.set([...current, marque]);
    }
    this.currentPage.set(1);
  }

  applyFilters(): void {
    this.currentPage.set(1);
  }

  resetFilters(): void {
    this.selectedCategories.set([]);
    this.selectedMarques.set([]);
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = 'nom';
    this.currentPage.set(1);
  }

  changePage(page: number): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
