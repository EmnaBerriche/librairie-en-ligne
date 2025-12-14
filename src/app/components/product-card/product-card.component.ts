/**
 * COMPOSANT PRODUCT CARD - Carte produit réutilisable
 * =====================================================
 * Affiche un produit sous forme de carte avec:
 * - Image
 * - Nom et description
 * - Prix en TND
 * - Bouton ajouter au panier
 * 
 * CONCEPTS ANGULAR:
 * - @Input(): Permet de recevoir des données du composant parent
 * - @Output(): Permet d'émettre des événements vers le parent
 * - EventEmitter: Classe pour créer des événements personnalisés
 */

import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="product-card" [class.promo]="product.enPromotion">
      <!-- Badge promotion -->
      @if (product.enPromotion) {
        <span class="promo-badge">Promo</span>
      }

      <!-- Image du produit -->
      <div class="product-image">
        <img [src]="product.image" [alt]="product.nom" loading="lazy">
        <div class="product-overlay">
          <a [routerLink]="['/produit', product.categorie === 'Livres' ? 'livres' : 'fournitures', product.id]" 
             class="btn-view">
            <i class="fas fa-eye"></i> Voir détails
          </a>
        </div>
      </div>

      <!-- Informations du produit -->
      <div class="product-info">
        <span class="product-category">{{ product.categorie }}</span>
        <h3 class="product-name">{{ product.nom }}</h3>
        <p class="product-description">{{ product.description | slice:0:80 }}...</p>
        
        <!-- Prix -->
        <div class="product-price">
          @if (product.enPromotion && product.prixPromo) {
            <span class="old-price">{{ product.prix | number:'1.2-2' }} TND</span>
            <span class="current-price promo">{{ product.prixPromo | number:'1.2-2' }} TND</span>
          } @else {
            <span class="current-price">{{ product.prix | number:'1.2-2' }} TND</span>
          }
        </div>

        <!-- Stock -->
        <div class="product-stock" [class.low]="product.stock < 5">
          @if (product.stock > 0) {
            <i class="fas fa-check-circle"></i>
            {{ product.stock < 5 ? 'Plus que ' + product.stock + ' en stock' : 'En stock' }}
          } @else {
            <i class="fas fa-times-circle"></i>
            Rupture de stock
          }
        </div>

        <!-- Bouton ajouter au panier -->
        <button 
          class="btn-add-cart" 
          (click)="addToCart()"
          [disabled]="product.stock === 0"
        >
          <i class="fas fa-shopping-cart"></i>
          {{ isInCart ? 'Dans le panier' : 'Ajouter au panier' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
      position: relative;
    }

    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .promo-badge {
      position: absolute;
      top: 15px;
      left: 15px;
      background: #e53e3e;
      color: white;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      z-index: 10;
    }

    .product-image {
      position: relative;
      height: 250px;
      overflow: hidden;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .product-card:hover .product-image img {
      transform: scale(1.05);
    }

    .product-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(26, 54, 93, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .product-card:hover .product-overlay {
      opacity: 1;
    }

    .btn-view {
      background: white;
      color: #1a365d;
      padding: 12px 24px;
      border-radius: 25px;
      text-decoration: none;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s;
    }

    .btn-view:hover {
      background: #e53e3e;
      color: white;
    }

    .product-info {
      padding: 20px;
    }

    .product-category {
      color: #e53e3e;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .product-name {
      color: #1a365d;
      font-size: 1.2rem;
      margin: 10px 0;
      line-height: 1.4;
    }

    .product-description {
      color: #718096;
      font-size: 0.9rem;
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .product-price {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    .old-price {
      color: #a0aec0;
      text-decoration: line-through;
      font-size: 0.9rem;
    }

    .current-price {
      color: #1a365d;
      font-size: 1.3rem;
      font-weight: 700;
    }

    .current-price.promo {
      color: #e53e3e;
    }

    .product-stock {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      color: #38a169;
      margin-bottom: 15px;
    }

    .product-stock.low {
      color: #dd6b20;
    }

    .product-stock .fa-times-circle {
      color: #e53e3e;
    }

    .btn-add-cart {
      width: 100%;
      padding: 12px;
      background: #1a365d;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.3s;
    }

    .btn-add-cart:hover:not(:disabled) {
      background: #e53e3e;
    }

    .btn-add-cart:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
    }
  `]
})
export class ProductCardComponent {
  /**
   * @Input() - Reçoit le produit à afficher depuis le composant parent
   * Le point d'exclamation (!) indique que la valeur sera fournie
   */
  @Input() product!: Product;

  /**
   * @Output() - Émet un événement quand on ajoute au panier
   * Le composant parent peut écouter cet événement
   */
  @Output() addedToCart = new EventEmitter<Product>();

  // Injection du service panier
  private cartService = inject(CartService);

  /**
   * Vérifie si le produit est déjà dans le panier
   */
  get isInCart(): boolean {
    return this.cartService.isInCart(this.product.id);
  }

  /**
   * Ajoute le produit au panier
   */
  addToCart(): void {
    this.cartService.addToCart(this.product);
    this.addedToCart.emit(this.product);
  }
}
