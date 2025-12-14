/**
 * MODÈLE PRODUIT - Interfaces TypeScript
 * =========================================
 * Ces interfaces définissent la structure des données dans notre application.
 * TypeScript utilise ces interfaces pour la vérification de type à la compilation.
 */

// Interface de base pour tous les produits
export interface Product {
  id: number;                    // Identifiant unique du produit
  nom: string;                   // Nom du produit
  description: string;           // Description détaillée
  prix: number;                  // Prix en Dinar Tunisien (TND)
  image: string;                 // URL de l'image
  categorie: Categorie;          // Catégorie du produit
  stock: number;                 // Quantité disponible en stock
  dateAjout: Date;               // Date d'ajout au catalogue
  enPromotion?: boolean;         // Optionnel: si le produit est en promotion
  prixPromo?: number;            // Optionnel: prix promotionnel
}

// Interface spécifique pour les livres (hérite de Product)
export interface Livre extends Product {
  auteur: string;                // Auteur du livre
  editeur: string;               // Maison d'édition
  isbn: string;                  // Numéro ISBN
  nombrePages: number;           // Nombre de pages
  langue: string;                // Langue du livre
  anneePublication: number;      // Année de publication
  genre: GenreLivre;             // Genre littéraire
}

// Interface pour les fournitures scolaires
export interface Fourniture extends Product {
  marque: string;                // Marque du produit
  couleur?: string;              // Couleur (optionnel)
  dimensions?: string;           // Dimensions (optionnel)
  materiau?: string;             // Matériau de fabrication
}

// Énumération des catégories de produits
export enum Categorie {
  LIVRES = 'Livres',
  FOURNITURES = 'Fournitures Scolaires',
  PAPETERIE = 'Papeterie',
  BUREAUTIQUE = 'Bureautique',
  ART = 'Art et Loisirs'
}

// Énumération des genres de livres
export enum GenreLivre {
  ROMAN = 'Roman',
  SCIENCE_FICTION = 'Science-Fiction',
  HISTOIRE = 'Histoire',
  PHILOSOPHIE = 'Philosophie',
  SCIENCES = 'Sciences',
  INFORMATIQUE = 'Informatique',
  JEUNESSE = 'Jeunesse',
  SCOLAIRE = 'Scolaire',
  DICTIONNAIRE = 'Dictionnaire',
  BANDE_DESSINEE = 'Bande Dessinée'
}
