/**
 * MODÈLE COMMANDE - order.model.ts
 * =================================
 * Interface pour les commandes clients
 * 
 * CONCEPTS:
 * - OrderItem: Article dans une commande
 * - Order: Commande complète avec statut
 * - OrderStatus: Enum des états possibles d'une commande
 */

// Énumération des statuts de commande
export enum OrderStatus {
  EN_ATTENTE = 'En attente',
  CONFIRMEE = 'Confirmée',
  EN_PREPARATION = 'En préparation',
  EXPEDIEE = 'Expédiée',
  LIVREE = 'Livrée',
  ANNULEE = 'Annulée'
}

// Article dans une commande
export interface OrderItem {
  productId: number;
  productType: 'livre' | 'fourniture';
  nom: string;
  prix: number;
  quantite: number;
  image?: string;
}

// Adresse de livraison
export interface AdresseLivraison {
  rue: string;
  ville: string;
  codePostal: string;
  pays: string;
  telephone: string;
}

// Commande complète
export interface Order {
  id: number;
  userId: number;                    // ID de l'utilisateur
  clientName: string;                // Nom du client
  clientEmail: string;               // Email du client
  items: OrderItem[];                // Articles commandés
  total: number;                     // Total TTC en TND
  status: OrderStatus;               // Statut de la commande
  adresseLivraison: AdresseLivraison;
  dateCommande: Date;                // Date de création
  dateModification?: Date;           // Dernière modification
  notes?: string;                    // Notes admin
  methodePaiement: 'carte' | 'especes' | 'virement';
}
