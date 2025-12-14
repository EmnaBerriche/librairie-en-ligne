/**
 * PAGE CONTACT - ContactComponent
 * ================================
 * Page de contact avec formulaire et informations
 */

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="contact-page">
      <!-- Bannière -->
      <section class="page-banner">
        <div class="container">
          <h1><i class="fas fa-envelope"></i> Contactez-nous</h1>
          <p>Nous sommes là pour vous aider</p>
          <nav class="breadcrumb">
            <a routerLink="/">Accueil</a>
            <span>/</span>
            <span>Contact</span>
          </nav>
        </div>
      </section>

      <div class="page-content">
        <div class="container">
          <div class="contact-layout">
            <!-- Formulaire de contact -->
            <div class="contact-form-section">
              <h2>Envoyez-nous un message</h2>
              <p>Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.</p>
              
              <form class="contact-form" (ngSubmit)="onSubmit()">
                <div class="form-row">
                  <div class="form-group">
                    <label for="nom">Nom *</label>
                    <input 
                      type="text" 
                      id="nom" 
                      [(ngModel)]="formData.nom" 
                      name="nom"
                      required
                      placeholder="Votre nom"
                    >
                  </div>
                  <div class="form-group">
                    <label for="prenom">Prénom *</label>
                    <input 
                      type="text" 
                      id="prenom" 
                      [(ngModel)]="formData.prenom" 
                      name="prenom"
                      required
                      placeholder="Votre prénom"
                    >
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="email">Email *</label>
                    <input 
                      type="email" 
                      id="email" 
                      [(ngModel)]="formData.email" 
                      name="email"
                      required
                      placeholder="votre.email@exemple.com"
                    >
                  </div>
                  <div class="form-group">
                    <label for="telephone">Téléphone</label>
                    <input 
                      type="tel" 
                      id="telephone" 
                      [(ngModel)]="formData.telephone" 
                      name="telephone"
                      placeholder="+216 XX XXX XXX"
                    >
                  </div>
                </div>

                <div class="form-group">
                  <label for="sujet">Sujet *</label>
                  <select 
                    id="sujet" 
                    [(ngModel)]="formData.sujet" 
                    name="sujet"
                    required
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="commande">Question sur une commande</option>
                    <option value="produit">Question sur un produit</option>
                    <option value="livraison">Livraison</option>
                    <option value="retour">Retour/Remboursement</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="message">Message *</label>
                  <textarea 
                    id="message" 
                    [(ngModel)]="formData.message" 
                    name="message"
                    required
                    rows="6"
                    placeholder="Écrivez votre message ici..."
                  ></textarea>
                </div>

                <button type="submit" class="btn-submit" [disabled]="isSubmitting()">
                  @if (isSubmitting()) {
                    <i class="fas fa-spinner fa-spin"></i> Envoi en cours...
                  } @else {
                    <i class="fas fa-paper-plane"></i> Envoyer le message
                  }
                </button>

                @if (submitSuccess()) {
                  <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    Votre message a été envoyé avec succès! Nous vous répondrons bientôt.
                  </div>
                }
              </form>
            </div>

            <!-- Informations de contact -->
            <div class="contact-info-section">
              <div class="info-card">
                <h3>Nos coordonnées</h3>
                
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-map-marker-alt"></i>
                  </div>
                  <div class="info-content">
                    <h4>Adresse</h4>
                    <p>123 Avenue Habib Bourguiba<br>Tunis 1000, Tunisie</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-phone"></i>
                  </div>
                  <div class="info-content">
                    <h4>Téléphone</h4>
                    <p>+216 71 123 456<br>+216 71 789 012</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-envelope"></i>
                  </div>
                  <div class="info-content">
                    <h4>Email</h4>
                    <p>contact&#64;librairie-tunisie.tn<br>support&#64;librairie-tunisie.tn</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-clock"></i>
                  </div>
                  <div class="info-content">
                    <h4>Horaires d'ouverture</h4>
                    <p>Lundi - Samedi: 9h00 - 19h00<br>Dimanche: Fermé</p>
                  </div>
                </div>
              </div>

              <!-- Réseaux sociaux -->
              <div class="social-card">
                <h3>Suivez-nous</h3>
                <div class="social-links">
                  <a href="#" class="social-link facebook">
                    <i class="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" class="social-link instagram">
                    <i class="fab fa-instagram"></i>
                  </a>
                  <a href="#" class="social-link twitter">
                    <i class="fab fa-twitter"></i>
                  </a>
                  <a href="#" class="social-link linkedin">
                    <i class="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>

              <!-- FAQ rapide -->
              <div class="faq-card">
                <h3>Questions fréquentes</h3>
                <div class="faq-item">
                  <h4>Quels sont les délais de livraison?</h4>
                  <p>Nous livrons sous 24-48h dans tout le Grand Tunis et 3-5 jours pour le reste de la Tunisie.</p>
                </div>
                <div class="faq-item">
                  <h4>Comment puis-je suivre ma commande?</h4>
                  <p>Vous recevrez un email avec un lien de suivi dès que votre commande sera expédiée.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Carte Google Maps -->
          <div class="map-section">
            <h2>Nous trouver</h2>
            <div class="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.8267!2d10.1815!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ4JzIzLjQiTiAxMMKwMTAnNTMuNCJF!5e0!3m2!1sfr!2stn!4v1234567890" 
                width="100%" 
                height="400" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>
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
    }

    .contact-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 40px;
    }

    /* Form Section */
    .contact-form-section {
      background: white;
      padding: 40px;
      border-radius: 15px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    .contact-form-section h2 {
      color: #1a365d;
      margin-bottom: 10px;
    }

    .contact-form-section > p {
      color: #718096;
      margin-bottom: 30px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      color: #4a5568;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 14px 18px;
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #e53e3e;
    }

    .form-group textarea {
      resize: vertical;
    }

    .btn-submit {
      width: 100%;
      padding: 16px;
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

    .btn-submit:hover:not(:disabled) {
      background: #c53030;
      transform: translateY(-2px);
    }

    .btn-submit:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
    }

    .success-message {
      margin-top: 20px;
      padding: 15px;
      background: #c6f6d5;
      color: #276749;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    /* Info Section */
    .contact-info-section {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .info-card, .social-card, .faq-card {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    .info-card h3, .social-card h3, .faq-card h3 {
      color: #1a365d;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e2e8f0;
    }

    .info-item {
      display: flex;
      gap: 20px;
      margin-bottom: 25px;
    }

    .info-item:last-child {
      margin-bottom: 0;
    }

    .info-icon {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #e53e3e, #c53030);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .info-icon i {
      color: white;
      font-size: 1.2rem;
    }

    .info-content h4 {
      color: #1a365d;
      font-size: 1rem;
      margin-bottom: 5px;
    }

    .info-content p {
      color: #718096;
      line-height: 1.6;
    }

    .social-links {
      display: flex;
      gap: 15px;
    }

    .social-link {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      transition: transform 0.3s;
    }

    .social-link:hover {
      transform: translateY(-5px);
    }

    .social-link.facebook { background: #1877f2; }
    .social-link.instagram { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
    .social-link.twitter { background: #1da1f2; }
    .social-link.linkedin { background: #0077b5; }

    .faq-item {
      margin-bottom: 20px;
    }

    .faq-item:last-child {
      margin-bottom: 0;
    }

    .faq-item h4 {
      color: #1a365d;
      font-size: 0.95rem;
      margin-bottom: 8px;
    }

    .faq-item p {
      color: #718096;
      font-size: 0.9rem;
      line-height: 1.6;
    }

    /* Map Section */
    .map-section {
      margin-top: 60px;
    }

    .map-section h2 {
      color: #1a365d;
      text-align: center;
      margin-bottom: 30px;
    }

    .map-container {
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    @media (max-width: 992px) {
      .contact-layout {
        grid-template-columns: 1fr;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  isSubmitting = signal(false);
  submitSuccess = signal(false);

  formData = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  };

  onSubmit(): void {
    if (!this.formData.nom || !this.formData.email || !this.formData.sujet || !this.formData.message) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    this.isSubmitting.set(true);

    // Simulation d'envoi
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      
      // Réinitialiser le formulaire
      this.formData = {
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        sujet: '',
        message: ''
      };

      // Masquer le message de succès après 5 secondes
      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 5000);
    }, 2000);
  }
}
