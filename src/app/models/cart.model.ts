/**
 * MODÈLE PANIER - Interface TypeScript
 * =====================================
 * Définit la structure du panier d'achat
 */

import { Product } from './product.model';

// Un élément du panier
export interface CartItem {
  product: Product;              // Le produit ajouté
  quantite: number;              // Quantité commandée
}

// Le panier complet
export interface Cart {
  items: CartItem[];             // Liste des articles dans le panier
  totalItems: number;            // Nombre total d'articles
  totalPrix: number;             // Prix total en TND
}
