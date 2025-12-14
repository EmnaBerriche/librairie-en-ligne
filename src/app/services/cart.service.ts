/**
 * SERVICE PANIER - CartService
 * =============================
 * Ce service gère le panier d'achat de l'utilisateur.
 * Utilise les Signals Angular pour la gestion d'état réactive.
 * 
 * CONCEPTS ANGULAR IMPORTANTS:
 * - signal(): Nouvelle API de réactivité d'Angular (depuis v16)
 * - computed(): Valeur calculée qui se met à jour automatiquement
 * - effect(): Exécute du code quand un signal change
 */

import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models';
import { CartItem, Cart } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  /**
   * Signal contenant les articles du panier
   * Les Signals sont la nouvelle façon de gérer l'état réactif dans Angular
   */
  private cartItems = signal<CartItem[]>([]);

  /**
   * Computed: Calcule automatiquement le nombre total d'articles
   * Se met à jour chaque fois que cartItems change
   */
  totalItems = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.quantite, 0);
  });

  /**
   * Computed: Calcule automatiquement le prix total du panier
   */
  totalPrix = computed(() => {
    return this.cartItems().reduce((total, item) => {
      const prix = item.product.enPromotion && item.product.prixPromo 
        ? item.product.prixPromo 
        : item.product.prix;
      return total + (prix * item.quantite);
    }, 0);
  });

  /**
   * Computed: Retourne tous les articles du panier (lecture seule)
   */
  items = computed(() => this.cartItems());

  constructor() {
    // Charger le panier depuis le localStorage au démarrage
    this.loadCartFromStorage();
  }

  /**
   * Ajoute un produit au panier
   * @param product - Le produit à ajouter
   * @param quantite - La quantité à ajouter (défaut: 1)
   */
  addToCart(product: Product, quantite: number = 1): void {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      // Le produit existe déjà, on augmente la quantité
      this.cartItems.set(
        currentItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantite: item.quantite + quantite }
            : item
        )
      );
    } else {
      // Nouveau produit, on l'ajoute au panier
      this.cartItems.set([...currentItems, { product, quantite }]);
    }

    // Sauvegarder dans le localStorage
    this.saveCartToStorage();
  }

  /**
   * Retire un produit du panier
   * @param productId - L'ID du produit à retirer
   */
  removeFromCart(productId: number): void {
    this.cartItems.set(
      this.cartItems().filter(item => item.product.id !== productId)
    );
    this.saveCartToStorage();
  }

  /**
   * Met à jour la quantité d'un produit
   * @param productId - L'ID du produit
   * @param quantite - La nouvelle quantité
   */
  updateQuantity(productId: number, quantite: number): void {
    if (quantite <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.cartItems.set(
      this.cartItems().map(item =>
        item.product.id === productId
          ? { ...item, quantite }
          : item
      )
    );
    this.saveCartToStorage();
  }

  /**
   * Vide complètement le panier
   */
  clearCart(): void {
    this.cartItems.set([]);
    this.saveCartToStorage();
  }

  /**
   * Vérifie si un produit est dans le panier
   * @param productId - L'ID du produit à vérifier
   * @returns boolean
   */
  isInCart(productId: number): boolean {
    return this.cartItems().some(item => item.product.id === productId);
  }

  /**
   * Sauvegarde le panier dans le localStorage
   * Permet de persister le panier entre les sessions
   */
  private saveCartToStorage(): void {
    localStorage.setItem('cart', JSON.stringify(this.cartItems()));
  }

  /**
   * Charge le panier depuis le localStorage
   */
  private loadCartFromStorage(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        this.cartItems.set(JSON.parse(savedCart));
      } catch (e) {
        console.error('Erreur lors du chargement du panier:', e);
        this.cartItems.set([]);
      }
    }
  }
}
