/**
 * PAGE LIVRES - LivresComponent
 * ==============================
 * Page affichant le catalogue de livres avec:
 * - Filtres par genre, prix, auteur
 * - Tri des résultats
 * - Pagination
 * 
 * CONCEPTS ANGULAR:
 * - ActivatedRoute: Pour accéder aux paramètres de l'URL
 * - queryParams: Paramètres de requête dans l'URL
 * - FormGroup: Groupe de contrôles de formulaire réactif
 */

import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Livre, GenreLivre } from '../../models';

@Component({
  selector: 'app-livres',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent],
  template: `
    <!-- Bannière de la page -->
    <section class="page-banner">
      <div class="container">
        <h1><i class="fas fa-book"></i> Nos Livres</h1>
        <p>Découvrez notre sélection de livres pour tous les âges</p>
        <nav class="breadcrumb">
          <a routerLink="/">Accueil</a>
          <span>/</span>
          <span>Livres</span>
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
              
              <!-- Filtre par genre -->
              <div class="filter-group">
                <h4>Genre</h4>
                <div class="filter-options">
                  @for (genre of genres; track genre) {
                    <label class="checkbox-label">
                      <input 
                        type="checkbox" 
                        [value]="genre"
                        [checked]="selectedGenres().includes(genre)"
                        (change)="toggleGenre(genre)"
                      >
                      <span>{{ genre }}</span>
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

              <!-- Filtre par disponibilité -->
              <div class="filter-group">
                <h4>Disponibilité</h4>
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    [(ngModel)]="inStockOnly"
                    (change)="applyFilters()"
                  >
                  <span>En stock uniquement</span>
                </label>
              </div>

              <!-- Bouton réinitialiser -->
              <button class="btn-reset" (click)="resetFilters()">
                <i class="fas fa-undo"></i> Réinitialiser
              </button>
            </div>
          </aside>

          <!-- MAIN CONTENT - Liste des livres -->
          <main class="main-content">
            <!-- Barre d'outils -->
            <div class="toolbar">
              <div class="results-count">
                <strong>{{ filteredLivres().length }}</strong> livres trouvés
              </div>
              <div class="sort-options">
                <label>Trier par:</label>
                <select [(ngModel)]="sortBy" (change)="applyFilters()">
                  <option value="nom">Nom A-Z</option>
                  <option value="nom-desc">Nom Z-A</option>
                  <option value="prix">Prix croissant</option>
                  <option value="prix-desc">Prix décroissant</option>
                  <option value="date">Plus récents</option>
                </select>
              </div>
            </div>

            <!-- Grille des livres -->
            <div class="products-grid">
              @for (livre of paginatedLivres(); track livre.id) {
                <app-product-card 
                  [product]="livre"
                  (addedToCart)="onAddedToCart($event)"
                ></app-product-card>
              } @empty {
                <div class="no-results">
                  <i class="fas fa-search"></i>
                  <h3>Aucun livre trouvé</h3>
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
      background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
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

    .breadcrumb a:hover {
      text-decoration: underline;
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

    /* SIDEBAR */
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
      font-size: 0.95rem;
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

    /* MAIN CONTENT */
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

    .sort-options label {
      color: #4a5568;
    }

    .sort-options select {
      padding: 10px 15px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-size: 0.95rem;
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

    .no-results h3 {
      color: #4a5568;
      margin-bottom: 10px;
    }

    /* PAGINATION */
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
      border-color: #1a365d;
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

    /* RESPONSIVE */
    @media (max-width: 992px) {
      .content-layout {
        grid-template-columns: 1fr;
      }

      .sidebar {
        position: static;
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
export class LivresComponent implements OnInit {
  // Injection des services
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Liste des genres disponibles
  genres = Object.values(GenreLivre);

  // Signals pour les données
  allLivres = signal<Livre[]>([]);
  selectedGenres = signal<string[]>([]);
  
  // Filtres
  minPrice: number | null = null;
  maxPrice: number | null = null;
  inStockOnly = false;
  sortBy = 'nom';

  // Pagination
  itemsPerPage = 9;
  currentPage = signal(1);

  /**
   * Computed: Livres filtrés et triés
   */
  filteredLivres = computed(() => {
    let result = [...this.allLivres()];

    // Filtre par genre
    if (this.selectedGenres().length > 0) {
      result = result.filter(livre => 
        this.selectedGenres().includes(livre.genre)
      );
    }

    // Filtre par prix minimum
    if (this.minPrice !== null) {
      result = result.filter(livre => livre.prix >= this.minPrice!);
    }

    // Filtre par prix maximum
    if (this.maxPrice !== null) {
      result = result.filter(livre => livre.prix <= this.maxPrice!);
    }

    // Filtre par stock
    if (this.inStockOnly) {
      result = result.filter(livre => livre.stock > 0);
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
      case 'date':
        result.sort((a, b) => 
          new Date(b.dateAjout).getTime() - new Date(a.dateAjout).getTime()
        );
        break;
    }

    return result;
  });

  /**
   * Computed: Nombre total de pages
   */
  totalPages = computed(() => 
    Math.ceil(this.filteredLivres().length / this.itemsPerPage)
  );

  /**
   * Computed: Livres de la page courante
   */
  paginatedLivres = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredLivres().slice(start, end);
  });

  /**
   * Computed: Numéros des pages pour la pagination
   */
  pages = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  ngOnInit(): void {
    this.loadLivres();
    
    // Écouter les paramètres de l'URL
    this.route.queryParams.subscribe(params => {
      if (params['genre']) {
        this.selectedGenres.set([params['genre']]);
      }
    });
  }

  /**
   * Charge les livres depuis le service
   */
  private loadLivres(): void {
    this.productService.getLivres().subscribe(livres => {
      this.allLivres.set(livres);
    });
  }

  /**
   * Toggle un genre dans les filtres
   */
  toggleGenre(genre: string): void {
    const current = this.selectedGenres();
    if (current.includes(genre)) {
      this.selectedGenres.set(current.filter(g => g !== genre));
    } else {
      this.selectedGenres.set([...current, genre]);
    }
    this.currentPage.set(1);
  }

  /**
   * Applique les filtres
   */
  applyFilters(): void {
    this.currentPage.set(1);
  }

  /**
   * Réinitialise tous les filtres
   */
  resetFilters(): void {
    this.selectedGenres.set([]);
    this.minPrice = null;
    this.maxPrice = null;
    this.inStockOnly = false;
    this.sortBy = 'nom';
    this.currentPage.set(1);
  }

  /**
   * Change de page
   */
  changePage(page: number): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Callback quand un produit est ajouté au panier
   */
  onAddedToCart(product: any): void {
    console.log('Ajouté au panier:', product.nom);
  }
}
