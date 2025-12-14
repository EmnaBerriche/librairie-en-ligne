/**
 * COMPOSANT FOOTER - Pied de page
 * ================================
 * Affiche les informations du pied de page:
 * - Liens utiles
 * - Coordonnées
 * - Réseaux sociaux
 * - Copyright
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-main">
        <div class="container">
          <div class="footer-grid">
            <!-- À propos -->
            <div class="footer-section">
              <h3>
                <i class="fas fa-book-open"></i>
                Librairie<strong>Tunisie</strong>
              </h3>
              <p>
                Votre librairie en ligne de confiance depuis 2020. 
                Nous proposons une large sélection de livres et fournitures scolaires 
                de qualité à des prix compétitifs.
              </p>
              <div class="social-links">
                <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
              </div>
            </div>

            <!-- Liens rapides -->
            <div class="footer-section">
              <h4>Liens Rapides</h4>
              <ul>
                <li><a routerLink="/">Accueil</a></li>
                <li><a routerLink="/livres">Nos Livres</a></li>
                <li><a routerLink="/fournitures">Fournitures Scolaires</a></li>
                <li><a routerLink="/promotions">Promotions</a></li>
                <li><a routerLink="/contact">Nous Contacter</a></li>
              </ul>
            </div>

            <!-- Catégories -->
            <div class="footer-section">
              <h4>Catégories</h4>
              <ul>
                <li><a routerLink="/livres" [queryParams]="{genre: 'roman'}">Romans</a></li>
                <li><a routerLink="/livres" [queryParams]="{genre: 'scolaire'}">Livres Scolaires</a></li>
                <li><a routerLink="/livres" [queryParams]="{genre: 'jeunesse'}">Jeunesse</a></li>
                <li><a routerLink="/fournitures">Papeterie</a></li>
                <li><a routerLink="/fournitures">Bureautique</a></li>
              </ul>
            </div>

            <!-- Contact -->
            <div class="footer-section">
              <h4>Contact</h4>
              <ul class="contact-info">
                <li>
                  <i class="fas fa-map-marker-alt"></i>
                  <span>123 Avenue Habib Bourguiba, Tunis 1000</span>
                </li>
                <li>
                  <i class="fas fa-phone"></i>
                  <span>+216 71 123 456</span>
                </li>
                <li>
                  <i class="fas fa-envelope"></i>
                  <span>contact&#64;librairie-tunisie.tn</span>
                </li>
                <li>
                  <i class="fas fa-clock"></i>
                  <span>Lun - Sam: 9h - 19h</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Barre de paiement -->
      <div class="payment-bar">
        <div class="container">
          <span>Moyens de paiement acceptés:</span>
          <div class="payment-methods">
            <i class="fas fa-credit-card" title="Carte bancaire"></i>
            <i class="fas fa-money-bill-wave" title="Espèces à la livraison"></i>
            <i class="fas fa-university" title="Virement bancaire"></i>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="copyright">
        <div class="container">
          <p>&copy; {{ currentYear }} LibrairieTunisie. Tous droits réservés.</p>
          <div class="legal-links">
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
            <a href="#">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a365d;
      color: white;
      margin-top: auto;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .footer-main {
      padding: 60px 0 40px;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px;
    }

    .footer-section h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.5rem;
      margin-bottom: 20px;
    }

    .footer-section h3 i {
      color: #e53e3e;
    }

    .footer-section h3 strong {
      color: #e53e3e;
    }

    .footer-section h4 {
      font-size: 1.2rem;
      margin-bottom: 20px;
      position: relative;
      padding-bottom: 10px;
    }

    .footer-section h4::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 2px;
      background: #e53e3e;
    }

    .footer-section p {
      color: #a0aec0;
      line-height: 1.8;
      margin-bottom: 20px;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section ul li {
      margin-bottom: 12px;
    }

    .footer-section ul li a {
      color: #a0aec0;
      text-decoration: none;
      transition: color 0.3s;
    }

    .footer-section ul li a:hover {
      color: #e53e3e;
    }

    .contact-info li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .contact-info li i {
      color: #e53e3e;
      margin-top: 4px;
    }

    .contact-info li span {
      color: #a0aec0;
    }

    .social-links {
      display: flex;
      gap: 15px;
    }

    .social-links a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: rgba(255,255,255,0.1);
      color: white;
      border-radius: 50%;
      text-decoration: none;
      transition: all 0.3s;
    }

    .social-links a:hover {
      background: #e53e3e;
      transform: translateY(-3px);
    }

    .payment-bar {
      background: rgba(0,0,0,0.2);
      padding: 20px 0;
    }

    .payment-bar .container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }

    .payment-methods {
      display: flex;
      gap: 20px;
    }

    .payment-methods i {
      font-size: 1.5rem;
      color: #a0aec0;
    }

    .copyright {
      background: rgba(0,0,0,0.3);
      padding: 20px 0;
    }

    .copyright .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .copyright p {
      color: #a0aec0;
      margin: 0;
    }

    .legal-links {
      display: flex;
      gap: 20px;
    }

    .legal-links a {
      color: #a0aec0;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s;
    }

    .legal-links a:hover {
      color: white;
    }

    /* Responsive */
    @media (max-width: 992px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .footer-grid {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .footer-section h4::after {
        left: 50%;
        transform: translateX(-50%);
      }

      .contact-info li {
        justify-content: center;
      }

      .social-links {
        justify-content: center;
      }

      .copyright .container {
        flex-direction: column;
        gap: 10px;
      }

      .legal-links {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
