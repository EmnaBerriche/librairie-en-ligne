/**
 * PAGE DÉTAIL PRODUIT - ProductDetailComponent
 * =============================================
 * Affiche les détails complets d'un produit avec:
 * - Grande image
 * - Informations détaillées
 * - Sélection de quantité
 * - Bouton ajouter au panier
 * - Produits similaires
 * 
 * CONCEPTS ANGULAR:
 * - ActivatedRoute.params: Accès aux paramètres de route
 * - switchMap: Opérateur RxJS pour chaîner des observables
 */

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product, Livre, Fourniture } from '../../models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCardComponent],
  template: `
    @if (product()) {
      <div class="product-detail">
        <!-- Breadcrumb -->
        <nav class="breadcrumb-nav">
          <div class="container">
            <a routerLink="/">Accueil</a>
            <span>/</span>
            <a [routerLink]="[productType() === 'livres' ? '/livres' : '/fournitures']">
              {{ productType() === 'livres' ? 'Livres' : 'Fournitures' }}
            </a>
            <span>/</span>
            <span>{{ product()!.nom }}</span>
          </div>
        </nav>

        <!-- Détails du produit -->
        <section class="product-section">
          <div class="container">
            <div class="product-grid">
              <!-- Image du produit -->
              <div class="product-gallery">
                <div class="main-image">
                  @if (product()!.enPromotion) {
                    <span class="promo-badge">Promotion</span>
                  }
                  <img [src]="product()!.image" [alt]="product()!.nom">
                </div>
              </div>

              <!-- Informations du produit -->
              <div class="product-info">
                <span class="product-category">{{ product()!.categorie }}</span>
                <h1 class="product-title">{{ product()!.nom }}</h1>
                
                <!-- Prix -->
                <div class="product-price">
                  @if (product()!.enPromotion && product()!.prixPromo) {
                    <span class="old-price">{{ product()!.prix | number:'1.2-2' }} TND</span>
                    <span class="current-price promo">{{ product()!.prixPromo | number:'1.2-2' }} TND</span>
                    <span class="discount">
                      -{{ calculateDiscount(product()!.prix, product()!.prixPromo!) }}%
                    </span>
                  } @else {
                    <span class="current-price">{{ product()!.prix | number:'1.2-2' }} TND</span>
                  }
                </div>

                <!-- Description -->
                <p class="product-description">{{ product()!.description }}</p>

                <!-- Détails spécifiques si c'est un livre -->
                @if (isLivre(product()!)) {
                  <div class="product-details">
                    <h3>Détails du livre</h3>
                    <table>
                      <tr>
                        <td>Auteur</td>
                        <td>{{ asLivre(product()!).auteur }}</td>
                      </tr>
                      <tr>
                        <td>Éditeur</td>
                        <td>{{ asLivre(product()!).editeur }}</td>
                      </tr>
                      <tr>
                        <td>ISBN</td>
                        <td>{{ asLivre(product()!).isbn }}</td>
                      </tr>
                      <tr>
                        <td>Pages</td>
                        <td>{{ asLivre(product()!).nombrePages }}</td>
                      </tr>
                      <tr>
                        <td>Langue</td>
                        <td>{{ asLivre(product()!).langue }}</td>
                      </tr>
                      <tr>
                        <td>Genre</td>
                        <td>{{ asLivre(product()!).genre }}</td>
                      </tr>
                    </table>
                  </div>
                }

                <!-- Détails si c'est une fourniture -->
                @if (isFourniture(product()!)) {
                  <div class="product-details">
                    <h3>Caractéristiques</h3>
                    <table>
                      <tr>
                        <td>Marque</td>
                        <td>{{ asFourniture(product()!).marque }}</td>
                      </tr>
                      @if (asFourniture(product()!).couleur) {
                        <tr>
                          <td>Couleur</td>
                          <td>{{ asFourniture(product()!).couleur }}</td>
                        </tr>
                      }
                      @if (asFourniture(product()!).materiau) {
                        <tr>
                          <td>Matériau</td>
                          <td>{{ asFourniture(product()!).materiau }}</td>
                        </tr>
                      }
                    </table>
                  </div>
                }

                <!-- Stock -->
                <div class="stock-info" [class.low]="product()!.stock < 5" [class.out]="product()!.stock === 0">
                  @if (product()!.stock > 10) {
                    <i class="fas fa-check-circle"></i> En stock
                  } @else if (product()!.stock > 0) {
                    <i class="fas fa-exclamation-circle"></i> Plus que {{ product()!.stock }} en stock
                  } @else {
                    <i class="fas fa-times-circle"></i> Rupture de stock
                  }
                </div>

                <!-- Actions -->
                <div class="product-actions">
                  <div class="quantity-selector">
                    <button (click)="decreaseQuantity()" [disabled]="quantity <= 1">
                      <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" [(ngModel)]="quantity" min="1" [max]="product()!.stock">
                    <button (click)="increaseQuantity()" [disabled]="quantity >= product()!.stock">
                      <i class="fas fa-plus"></i>
                    </button>
                  </div>
                  <button 
                    class="btn-add-cart" 
                    (click)="addToCart()"
                    [disabled]="product()!.stock === 0"
                  >
                    <i class="fas fa-shopping-cart"></i>
                    Ajouter au panier
                  </button>
                </div>

                <!-- Avantages -->
                <div class="product-benefits">
                  <div class="benefit">
                    <i class="fas fa-truck"></i>
                    <span>Livraison gratuite à partir de 100 TND</span>
                  </div>
                  <div class="benefit">
                    <i class="fas fa-undo"></i>
                    <span>Retour gratuit sous 30 jours</span>
                  </div>
                  <div class="benefit">
                    <i class="fas fa-shield-alt"></i>
                    <span>Paiement 100% sécurisé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Produits similaires -->
        <section class="similar-products">
          <div class="container">
            <h2>Vous pourriez aussi aimer</h2>
            <div class="products-grid">
              @for (similar of similarProducts(); track similar.id) {
                <app-product-card [product]="similar"></app-product-card>
              }
            </div>
          </div>
        </section>
      </div>
    } @else {
      <div class="loading">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Chargement du produit...</p>
      </div>
    }
  `,
  styles: [`
    .breadcrumb-nav {
      background: #f7fafc;
      padding: 15px 0;
    }

    .breadcrumb-nav .container {
      display: flex;
      gap: 10px;
      font-size: 0.9rem;
    }

    .breadcrumb-nav a {
      color: #4a5568;
      text-decoration: none;
    }

    .breadcrumb-nav a:hover {
      color: #e53e3e;
    }

    .breadcrumb-nav span:last-child {
      color: #1a365d;
      font-weight: 500;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .product-section {
      padding: 60px 0;
    }

    .product-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }

    .product-gallery {
      position: sticky;
      top: 100px;
    }

    .main-image {
      position: relative;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    }

    .main-image img {
      width: 100%;
      height: 500px;
      object-fit: cover;
    }

    .promo-badge {
      position: absolute;
      top: 20px;
      left: 20px;
      background: #e53e3e;
      color: white;
      padding: 8px 20px;
      border-radius: 25px;
      font-weight: 600;
    }

    .product-info {
      padding: 20px 0;
    }

    .product-category {
      color: #e53e3e;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-size: 0.9rem;
    }

    .product-title {
      color: #1a365d;
      font-size: 2.2rem;
      margin: 15px 0;
      line-height: 1.3;
    }

    .product-price {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 25px;
    }

    .old-price {
      color: #a0aec0;
      text-decoration: line-through;
      font-size: 1.2rem;
    }

    .current-price {
      color: #1a365d;
      font-size: 2rem;
      font-weight: 700;
    }

    .current-price.promo {
      color: #e53e3e;
    }

    .discount {
      background: #fed7d7;
      color: #e53e3e;
      padding: 5px 12px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .product-description {
      color: #4a5568;
      line-height: 1.8;
      font-size: 1.05rem;
      margin-bottom: 30px;
    }

    .product-details {
      background: #f7fafc;
      padding: 25px;
      border-radius: 12px;
      margin-bottom: 25px;
    }

    .product-details h3 {
      color: #1a365d;
      font-size: 1.2rem;
      margin-bottom: 15px;
    }

    .product-details table {
      width: 100%;
    }

    .product-details td {
      padding: 10px 0;
      border-bottom: 1px solid #e2e8f0;
    }

    .product-details td:first-child {
      color: #718096;
      width: 40%;
    }

    .product-details td:last-child {
      color: #1a365d;
      font-weight: 500;
    }

    .stock-info {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #38a169;
      font-weight: 500;
      margin-bottom: 25px;
    }

    .stock-info.low {
      color: #dd6b20;
    }

    .stock-info.out {
      color: #e53e3e;
    }

    .product-actions {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      overflow: hidden;
    }

    .quantity-selector button {
      width: 45px;
      height: 50px;
      border: none;
      background: #f7fafc;
      cursor: pointer;
      transition: background 0.3s;
    }

    .quantity-selector button:hover:not(:disabled) {
      background: #e2e8f0;
    }

    .quantity-selector button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quantity-selector input {
      width: 60px;
      height: 50px;
      border: none;
      text-align: center;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .btn-add-cart {
      flex: 1;
      padding: 15px 30px;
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

    .btn-add-cart:hover:not(:disabled) {
      background: #c53030;
      transform: translateY(-2px);
    }

    .btn-add-cart:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
    }

    .product-benefits {
      display: flex;
      flex-direction: column;
      gap: 15px;
      padding: 25px;
      background: #f7fafc;
      border-radius: 12px;
    }

    .benefit {
      display: flex;
      align-items: center;
      gap: 15px;
      color: #4a5568;
    }

    .benefit i {
      color: #38a169;
      font-size: 1.2rem;
    }

    .similar-products {
      padding: 60px 0;
      background: #f7fafc;
    }

    .similar-products h2 {
      color: #1a365d;
      font-size: 1.8rem;
      margin-bottom: 40px;
      text-align: center;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      color: #718096;
    }

    .loading i {
      font-size: 3rem;
      margin-bottom: 20px;
      color: #e53e3e;
    }

    @media (max-width: 992px) {
      .product-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .product-gallery {
        position: static;
      }

      .products-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .product-actions {
        flex-direction: column;
      }

      .products-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product = signal<Product | null>(null);
  productType = signal<'livres' | 'fournitures'>('livres');
  similarProducts = signal<Product[]>([]);
  quantity = 1;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      const type = params['type'] as 'livres' | 'fournitures';
      this.productType.set(type);
      this.loadProduct(id, type);
    });
  }

  private loadProduct(id: number, type: 'livres' | 'fournitures'): void {
    this.productService.getProductById(id, type).subscribe(product => {
      this.product.set(product || null);
      if (product) {
        this.loadSimilarProducts(type);
      }
    });
  }

  private loadSimilarProducts(type: 'livres' | 'fournitures'): void {
    if (type === 'livres') {
      this.productService.getLivres().subscribe((products: Product[]) => {
        const similar = products
          .filter((p: Product) => p.id !== this.product()?.id)
          .slice(0, 4);
        this.similarProducts.set(similar);
      });
    } else {
      this.productService.getFournitures().subscribe((products: Product[]) => {
        const similar = products
          .filter((p: Product) => p.id !== this.product()?.id)
          .slice(0, 4);
        this.similarProducts.set(similar);
      });
    }
  }

  // Type guards pour TypeScript
  isLivre(product: Product): product is Livre {
    return 'auteur' in product;
  }

  isFourniture(product: Product): product is Fourniture {
    return 'marque' in product && !('auteur' in product);
  }

  asLivre(product: Product): Livre {
    return product as Livre;
  }

  asFourniture(product: Product): Fourniture {
    return product as Fourniture;
  }

  calculateDiscount(original: number, promo: number): number {
    return Math.round(((original - promo) / original) * 100);
  }

  increaseQuantity(): void {
    if (this.product() && this.quantity < this.product()!.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.product()) {
      this.cartService.addToCart(this.product()!, this.quantity);
      alert(`${this.product()!.nom} ajouté au panier!`);
    }
  }
}
