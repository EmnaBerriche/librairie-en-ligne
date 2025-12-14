/**
 * PAGE PANIER - CartComponent
 * ============================
 * Affiche le contenu du panier avec:
 * - Liste des articles
 * - Modification des quantités
 * - Suppression d'articles
 * - Récapitulatif et total
 * - Bouton commander
 */

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="cart-page">
      <!-- Bannière -->
      <section class="page-banner">
        <div class="container">
          <h1><i class="fas fa-shopping-cart"></i> Mon Panier</h1>
          <nav class="breadcrumb">
            <a routerLink="/">Accueil</a>
            <span>/</span>
            <span>Panier</span>
          </nav>
        </div>
      </section>

      <div class="page-content">
        <div class="container">
          @if (cartService.items().length > 0) {
            <div class="cart-layout">
              <!-- Liste des articles -->
              <div class="cart-items">
                <div class="cart-header">
                  <span class="col-product">Produit</span>
                  <span class="col-price">Prix</span>
                  <span class="col-quantity">Quantité</span>
                  <span class="col-total">Total</span>
                  <span class="col-action"></span>
                </div>

                @for (item of cartService.items(); track item.product.id) {
                  <div class="cart-item">
                    <div class="col-product">
                      <img [src]="item.product.image" [alt]="item.product.nom">
                      <div class="product-info">
                        <h3>{{ item.product.nom }}</h3>
                        <span class="category">{{ item.product.categorie }}</span>
                      </div>
                    </div>
                    <div class="col-price">
                      @if (item.product.enPromotion && item.product.prixPromo) {
                        <span class="old-price">{{ item.product.prix | number:'1.2-2' }} TND</span>
                        <span class="current-price">{{ item.product.prixPromo | number:'1.2-2' }} TND</span>
                      } @else {
                        <span class="current-price">{{ item.product.prix | number:'1.2-2' }} TND</span>
                      }
                    </div>
                    <div class="col-quantity">
                      <div class="quantity-selector">
                        <button (click)="updateQuantity(item.product.id, item.quantite - 1)">
                          <i class="fas fa-minus"></i>
                        </button>
                        <input 
                          type="number" 
                          [value]="item.quantite"
                          (change)="onQuantityChange($event, item.product.id)"
                          min="1"
                        >
                        <button (click)="updateQuantity(item.product.id, item.quantite + 1)">
                          <i class="fas fa-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div class="col-total">
                      <span class="item-total">
                        {{ getItemTotal(item) | number:'1.2-2' }} TND
                      </span>
                    </div>
                    <div class="col-action">
                      <button class="btn-remove" (click)="removeItem(item.product.id)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                }

                <!-- Actions du panier -->
                <div class="cart-actions">
                  <a routerLink="/livres" class="btn-continue">
                    <i class="fas fa-arrow-left"></i> Continuer les achats
                  </a>
                  <button class="btn-clear" (click)="clearCart()">
                    <i class="fas fa-trash-alt"></i> Vider le panier
                  </button>
                </div>
              </div>

              <!-- Récapitulatif -->
              <div class="cart-summary">
                <h2>Récapitulatif</h2>
                
                <div class="summary-row">
                  <span>Sous-total ({{ cartService.totalItems() }} articles)</span>
                  <span>{{ cartService.totalPrix() | number:'1.2-2' }} TND</span>
                </div>
                
                <div class="summary-row">
                  <span>Livraison</span>
                  <span>{{ getShippingCost() | number:'1.2-2' }} TND</span>
                </div>
                
                @if (cartService.totalPrix() >= 100) {
                  <div class="free-shipping">
                    <i class="fas fa-check-circle"></i>
                    Livraison gratuite appliquée!
                  </div>
                } @else {
                  <div class="shipping-info">
                    Plus que {{ 100 - cartService.totalPrix() | number:'1.2-2' }} TND pour la livraison gratuite
                  </div>
                }

                <div class="summary-divider"></div>

                <div class="summary-row total">
                  <span>Total</span>
                  <span>{{ getTotal() | number:'1.2-2' }} TND</span>
                </div>

                <!-- Code promo -->
                <div class="promo-code">
                  <input type="text" placeholder="Code promo" [(ngModel)]="promoCode">
                  <button (click)="applyPromoCode()">Appliquer</button>
                </div>

                <!-- Bouton commander -->
                <button class="btn-checkout">
                  <i class="fas fa-lock"></i> Passer la commande
                </button>

                <!-- Moyens de paiement -->
                <div class="payment-methods">
                  <span>Paiements acceptés:</span>
                  <div class="methods">
                    <i class="fas fa-credit-card" title="Carte bancaire"></i>
                    <i class="fas fa-money-bill-wave" title="Espèces"></i>
                    <i class="fas fa-university" title="Virement"></i>
                  </div>
                </div>
              </div>
            </div>
          } @else {
            <!-- Panier vide -->
            <div class="empty-cart">
              <i class="fas fa-shopping-cart"></i>
              <h2>Votre panier est vide</h2>
              <p>Découvrez nos produits et commencez vos achats!</p>
              <a routerLink="/livres" class="btn-shop">
                <i class="fas fa-book"></i> Voir nos livres
              </a>
            </div>
          }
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
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .breadcrumb {
      display: flex;
      justify-content: center;
      gap: 10px;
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
      padding: 60px 0;
      background: #f7fafc;
      min-height: 60vh;
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 40px;
      align-items: start;
    }

    /* Cart Items */
    .cart-items {
      background: white;
      border-radius: 15px;
      padding: 30px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    .cart-header {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 50px;
      gap: 20px;
      padding-bottom: 20px;
      border-bottom: 2px solid #e2e8f0;
      font-weight: 600;
      color: #4a5568;
    }

    .cart-item {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 50px;
      gap: 20px;
      padding: 25px 0;
      border-bottom: 1px solid #e2e8f0;
      align-items: center;
    }

    .col-product {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .col-product img {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: 10px;
    }

    .product-info h3 {
      color: #1a365d;
      font-size: 1.1rem;
      margin-bottom: 5px;
    }

    .product-info .category {
      color: #718096;
      font-size: 0.9rem;
    }

    .col-price {
      text-align: center;
    }

    .old-price {
      color: #a0aec0;
      text-decoration: line-through;
      font-size: 0.9rem;
      display: block;
    }

    .current-price {
      color: #1a365d;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .quantity-selector {
      display: flex;
      align-items: center;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
    }

    .quantity-selector button {
      width: 35px;
      height: 35px;
      border: none;
      background: #f7fafc;
      cursor: pointer;
    }

    .quantity-selector button:hover {
      background: #e2e8f0;
    }

    .quantity-selector input {
      width: 50px;
      height: 35px;
      border: none;
      text-align: center;
      font-weight: 600;
    }

    .col-total {
      text-align: center;
    }

    .item-total {
      color: #e53e3e;
      font-weight: 700;
      font-size: 1.2rem;
    }

    .btn-remove {
      width: 40px;
      height: 40px;
      border: none;
      background: #fed7d7;
      color: #e53e3e;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-remove:hover {
      background: #e53e3e;
      color: white;
    }

    .cart-actions {
      display: flex;
      justify-content: space-between;
      margin-top: 25px;
      padding-top: 25px;
    }

    .btn-continue, .btn-clear {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 25px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-continue {
      background: #f7fafc;
      color: #4a5568;
      border: 1px solid #e2e8f0;
    }

    .btn-continue:hover {
      background: #1a365d;
      color: white;
    }

    .btn-clear {
      background: none;
      border: none;
      color: #e53e3e;
      cursor: pointer;
    }

    .btn-clear:hover {
      text-decoration: underline;
    }

    /* Cart Summary */
    .cart-summary {
      background: white;
      border-radius: 15px;
      padding: 30px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      position: sticky;
      top: 100px;
    }

    .cart-summary h2 {
      color: #1a365d;
      font-size: 1.5rem;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e2e8f0;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 15px;
      color: #4a5568;
    }

    .summary-row.total {
      font-size: 1.3rem;
      font-weight: 700;
      color: #1a365d;
    }

    .summary-row.total span:last-child {
      color: #e53e3e;
    }

    .summary-divider {
      height: 2px;
      background: #e2e8f0;
      margin: 20px 0;
    }

    .free-shipping {
      background: #c6f6d5;
      color: #276749;
      padding: 12px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 15px 0;
    }

    .shipping-info {
      background: #fef3cd;
      color: #856404;
      padding: 12px;
      border-radius: 8px;
      margin: 15px 0;
      font-size: 0.9rem;
      text-align: center;
    }

    .promo-code {
      display: flex;
      gap: 10px;
      margin: 20px 0;
    }

    .promo-code input {
      flex: 1;
      padding: 12px 15px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

    .promo-code button {
      padding: 12px 20px;
      background: #1a365d;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s;
    }

    .promo-code button:hover {
      background: #2c5282;
    }

    .btn-checkout {
      width: 100%;
      padding: 18px;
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

    .btn-checkout:hover {
      background: #c53030;
      transform: translateY(-2px);
    }

    .payment-methods {
      margin-top: 25px;
      text-align: center;
      color: #718096;
      font-size: 0.9rem;
    }

    .methods {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 10px;
    }

    .methods i {
      font-size: 1.5rem;
      color: #4a5568;
    }

    /* Empty Cart */
    .empty-cart {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 15px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    .empty-cart i {
      font-size: 5rem;
      color: #cbd5e0;
      margin-bottom: 25px;
    }

    .empty-cart h2 {
      color: #1a365d;
      margin-bottom: 10px;
    }

    .empty-cart p {
      color: #718096;
      margin-bottom: 30px;
    }

    .btn-shop {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 15px 30px;
      background: #e53e3e;
      color: white;
      border-radius: 30px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s;
    }

    .btn-shop:hover {
      background: #c53030;
      transform: translateY(-3px);
    }

    @media (max-width: 992px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }

      .cart-header {
        display: none;
      }

      .cart-item {
        grid-template-columns: 1fr;
        gap: 15px;
      }

      .col-product {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class CartComponent {
  cartService = inject(CartService);
  promoCode = '';

  /**
   * Calcule le total d'un article (prix * quantité)
   */
  getItemTotal(item: any): number {
    const prix = item.product.enPromotion && item.product.prixPromo 
      ? item.product.prixPromo 
      : item.product.prix;
    return prix * item.quantite;
  }

  /**
   * Retourne les frais de livraison (gratuit si > 100 TND)
   */
  getShippingCost(): number {
    return this.cartService.totalPrix() >= 100 ? 0 : 7;
  }

  /**
   * Calcule le total avec livraison
   */
  getTotal(): number {
    return this.cartService.totalPrix() + this.getShippingCost();
  }

  /**
   * Met à jour la quantité d'un article
   */
  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  /**
   * Gère le changement de quantité via l'input
   */
  onQuantityChange(event: Event, productId: number): void {
    const input = event.target as HTMLInputElement;
    const quantity = parseInt(input.value, 10);
    if (quantity > 0) {
      this.updateQuantity(productId, quantity);
    }
  }

  /**
   * Supprime un article du panier
   */
  removeItem(productId: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet article?')) {
      this.cartService.removeFromCart(productId);
    }
  }

  /**
   * Vide le panier
   */
  clearCart(): void {
    if (confirm('Voulez-vous vraiment vider votre panier?')) {
      this.cartService.clearCart();
    }
  }

  /**
   * Applique un code promo
   */
  applyPromoCode(): void {
    if (this.promoCode.trim()) {
      alert('Code promo non valide');
    }
  }
}
