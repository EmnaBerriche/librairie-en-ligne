/**
 * PAGE D'ACCUEIL - HomeComponent
 * ===============================
 * Page principale du site affichant:
 * - Bannière hero avec slider
 * - Catégories principales
 * - Nouveautés
 * - Produits en promotion
 * - Section avantages
 * 
 * CONCEPTS ANGULAR:
 * - OnInit: Interface du cycle de vie (lifecycle hook)
 * - ngOnInit(): Méthode appelée après l'initialisation du composant
 * - async pipe: Gère automatiquement les souscriptions aux Observables
 */

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product, Livre, Fourniture } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
    <!-- HERO SECTION - Bannière principale -->
    <section class="hero">
      <div class="hero-content">
        <h1>Bienvenue à la <span>Librairie Tunisie</span></h1>
        <p>Découvrez notre sélection de livres et fournitures scolaires de qualité</p>
        <div class="hero-buttons">
          <a routerLink="/livres" class="btn btn-primary">
            <i class="fas fa-book"></i> Nos Livres
          </a>
          <a routerLink="/fournitures" class="btn btn-secondary">
            <i class="fas fa-pencil-alt"></i> Fournitures
          </a>
        </div>
      </div>
      <div class="hero-decoration">
        <div class="circle"></div>
        <div class="circle"></div>
      </div>
    </section>

    <!-- CATEGORIES SECTION -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title">Nos Catégories</h2>
        <div class="categories-grid">
          <a routerLink="/livres" class="category-card">
            <div class="category-icon">
              <i class="fas fa-book"></i>
            </div>
            <h3>Livres</h3>
            <p>Romans, manuels scolaires, BD...</p>
          </a>
          <a routerLink="/fournitures" class="category-card">
            <div class="category-icon">
              <i class="fas fa-pencil-ruler"></i>
            </div>
            <h3>Fournitures Scolaires</h3>
            <p>Cahiers, stylos, cartables...</p>
          </a>
          <a routerLink="/fournitures" [queryParams]="{type: 'papeterie'}" class="category-card">
            <div class="category-icon">
              <i class="fas fa-sticky-note"></i>
            </div>
            <h3>Papeterie</h3>
            <p>Notes, post-it, classeurs...</p>
          </a>
          <a routerLink="/fournitures" [queryParams]="{type: 'bureautique'}" class="category-card">
            <div class="category-icon">
              <i class="fas fa-print"></i>
            </div>
            <h3>Bureautique</h3>
            <p>Imprimantes, papier, encre...</p>
          </a>
        </div>
      </div>
    </section>

    <!-- PROMOTIONS SECTION -->
    <section class="promotions">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            <i class="fas fa-fire"></i> Offres Spéciales
          </h2>
          <a routerLink="/promotions" class="view-all">
            Voir tout <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        <div class="products-grid">
          @for (product of promotions(); track product.id) {
            <app-product-card [product]="product"></app-product-card>
          } @empty {
            <p class="no-products">Aucune promotion pour le moment</p>
          }
        </div>
      </div>
    </section>

    <!-- NOUVEAUTÉS SECTION -->
    <section class="nouveautes">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            <i class="fas fa-star"></i> Nouveautés
          </h2>
          <a routerLink="/livres" class="view-all">
            Voir tout <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        <div class="products-grid">
          @for (livre of nouveautesLivres(); track livre.id) {
            <app-product-card [product]="livre"></app-product-card>
          } @empty {
            <p class="no-products">Chargement des nouveautés...</p>
          }
        </div>
      </div>
    </section>

    <!-- FOURNITURES POPULAIRES -->
    <section class="fournitures-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">
            <i class="fas fa-graduation-cap"></i> Fournitures Populaires
          </h2>
          <a routerLink="/fournitures" class="view-all">
            Voir tout <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        <div class="products-grid">
          @for (fourniture of fournituresPopulaires(); track fourniture.id) {
            <app-product-card [product]="fourniture"></app-product-card>
          } @empty {
            <p class="no-products">Chargement des fournitures...</p>
          }
        </div>
      </div>
    </section>

    <!-- AVANTAGES SECTION -->
    <section class="avantages">
      <div class="container">
        <div class="avantages-grid">
          <div class="avantage-item">
            <div class="avantage-icon">
              <i class="fas fa-truck"></i>
            </div>
            <h3>Livraison Rapide</h3>
            <p>Livraison partout en Tunisie sous 48h</p>
          </div>
          <div class="avantage-item">
            <div class="avantage-icon">
              <i class="fas fa-shield-alt"></i>
            </div>
            <h3>Paiement Sécurisé</h3>
            <p>Vos transactions sont 100% sécurisées</p>
          </div>
          <div class="avantage-item">
            <div class="avantage-icon">
              <i class="fas fa-undo"></i>
            </div>
            <h3>Retour Gratuit</h3>
            <p>30 jours pour changer d'avis</p>
          </div>
          <div class="avantage-item">
            <div class="avantage-icon">
              <i class="fas fa-headset"></i>
            </div>
            <h3>Support 24/7</h3>
            <p>Une équipe à votre écoute</p>
          </div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-content">
          <h2>Restez informé de nos offres</h2>
          <p>Inscrivez-vous à notre newsletter et recevez 10% de réduction sur votre première commande</p>
          <form class="newsletter-form" (submit)="subscribeNewsletter($event)">
            <input type="email" placeholder="Votre adresse email" required>
            <button type="submit">S'inscrire</button>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* HERO SECTION */
    .hero {
      background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
      color: white;
      padding: 100px 20px;
      position: relative;
      overflow: hidden;
    }

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
      position: relative;
      z-index: 2;
    }

    .hero h1 {
      font-size: 3rem;
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .hero h1 span {
      color: #fc8181;
    }

    .hero p {
      font-size: 1.3rem;
      margin-bottom: 30px;
      opacity: 0.9;
    }

    .hero-buttons {
      display: flex;
      gap: 20px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 15px 30px;
      border-radius: 30px;
      text-decoration: none;
      font-weight: 600;
      font-size: 1.1rem;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: #e53e3e;
      color: white;
    }

    .btn-primary:hover {
      background: #c53030;
      transform: translateY(-3px);
    }

    .btn-secondary {
      background: white;
      color: #1a365d;
    }

    .btn-secondary:hover {
      background: #f7fafc;
      transform: translateY(-3px);
    }

    .hero-decoration {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
    }

    .hero-decoration .circle {
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.1);
    }

    .hero-decoration .circle:nth-child(1) {
      width: 400px;
      height: 400px;
      top: -200px;
      right: -100px;
    }

    .hero-decoration .circle:nth-child(2) {
      width: 300px;
      height: 300px;
      bottom: -150px;
      left: -100px;
    }

    /* CONTAINER */
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* SECTION TITLES */
    .section-title {
      font-size: 2rem;
      color: #1a365d;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .section-title i {
      color: #e53e3e;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
    }

    .view-all {
      color: #e53e3e;
      text-decoration: none;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: gap 0.3s;
    }

    .view-all:hover {
      gap: 12px;
    }

    /* CATEGORIES */
    .categories {
      padding: 80px 0;
      background: #f7fafc;
    }

    .categories .section-title {
      text-align: center;
      justify-content: center;
      margin-bottom: 50px;
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }

    .category-card {
      background: white;
      padding: 40px 30px;
      border-radius: 15px;
      text-align: center;
      text-decoration: none;
      box-shadow: 0 4px 15px rgba(0,0,0,0.08);
      transition: all 0.3s ease;
    }

    .category-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }

    .category-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #1a365d, #2c5282);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
    }

    .category-icon i {
      font-size: 2rem;
      color: white;
    }

    .category-card h3 {
      color: #1a365d;
      font-size: 1.3rem;
      margin-bottom: 10px;
    }

    .category-card p {
      color: #718096;
      font-size: 0.95rem;
    }

    /* PRODUCTS SECTIONS */
    .promotions, .nouveautes, .fournitures-section {
      padding: 80px 0;
    }

    .promotions {
      background: white;
    }

    .nouveautes {
      background: #f7fafc;
    }

    .fournitures-section {
      background: white;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }

    .no-products {
      grid-column: 1 / -1;
      text-align: center;
      color: #718096;
      padding: 40px;
    }

    /* AVANTAGES */
    .avantages {
      padding: 80px 0;
      background: #1a365d;
      color: white;
    }

    .avantages-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }

    .avantage-item {
      text-align: center;
      padding: 30px;
    }

    .avantage-icon {
      width: 80px;
      height: 80px;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
    }

    .avantage-icon i {
      font-size: 2rem;
      color: #fc8181;
    }

    .avantage-item h3 {
      font-size: 1.2rem;
      margin-bottom: 10px;
    }

    .avantage-item p {
      opacity: 0.8;
      font-size: 0.95rem;
    }

    /* NEWSLETTER */
    .newsletter {
      padding: 80px 0;
      background: linear-gradient(135deg, #e53e3e, #c53030);
      color: white;
    }

    .newsletter-content {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }

    .newsletter h2 {
      font-size: 2rem;
      margin-bottom: 15px;
    }

    .newsletter p {
      margin-bottom: 30px;
      opacity: 0.9;
    }

    .newsletter-form {
      display: flex;
      gap: 15px;
      max-width: 500px;
      margin: 0 auto;
    }

    .newsletter-form input {
      flex: 1;
      padding: 15px 25px;
      border: none;
      border-radius: 30px;
      font-size: 1rem;
      outline: none;
    }

    .newsletter-form button {
      padding: 15px 30px;
      background: #1a365d;
      color: white;
      border: none;
      border-radius: 30px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
    }

    .newsletter-form button:hover {
      background: #2c5282;
    }

    /* RESPONSIVE */
    @media (max-width: 992px) {
      .categories-grid,
      .products-grid,
      .avantages-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .hero h1 {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 576px) {
      .categories-grid,
      .products-grid,
      .avantages-grid {
        grid-template-columns: 1fr;
      }

      .hero h1 {
        font-size: 2rem;
      }

      .hero p {
        font-size: 1.1rem;
      }

      .newsletter-form {
        flex-direction: column;
      }

      .section-header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  // Injection des services
  private productService = inject(ProductService);

  // Signals pour stocker les données
  promotions = signal<Product[]>([]);
  nouveautesLivres = signal<Livre[]>([]);
  fournituresPopulaires = signal<Fourniture[]>([]);

  /**
   * ngOnInit - Méthode du cycle de vie Angular
   * Appelée une fois que le composant est initialisé
   * C'est ici qu'on charge les données initiales
   */
  ngOnInit(): void {
    this.loadPromotions();
    this.loadNouveautes();
    this.loadFournitures();
  }

  /**
   * Charge les produits en promotion
   */
  private loadPromotions(): void {
    this.productService.getPromotions().subscribe(products => {
      this.promotions.set(products.slice(0, 4));
    });
  }

  /**
   * Charge les nouveaux livres
   */
  private loadNouveautes(): void {
    this.productService.getLivres().subscribe(livres => {
      this.nouveautesLivres.set(livres.slice(0, 4));
    });
  }

  /**
   * Charge les fournitures populaires
   */
  private loadFournitures(): void {
    this.productService.getFournitures().subscribe(fournitures => {
      this.fournituresPopulaires.set(fournitures.slice(0, 4));
    });
  }

  /**
   * Inscription à la newsletter
   */
  subscribeNewsletter(event: Event): void {
    event.preventDefault();
    alert('Merci pour votre inscription à notre newsletter!');
  }
}
