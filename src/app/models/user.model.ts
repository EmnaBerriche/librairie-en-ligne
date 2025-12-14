/**
 * MODÈLE UTILISATEUR - Interface TypeScript
 * ==========================================
 * Définit la structure des données utilisateur
 */

export interface User {
  id: number;                    // Identifiant unique
  nom: string;                   // Nom de famille
  prenom: string;                // Prénom
  email: string;                 // Adresse email
  telephone?: string;            // Numéro de téléphone (optionnel)
  adresse?: Adresse;             // Adresse de livraison (optionnel)
  dateInscription: Date;         // Date d'inscription
}

// Adresse de livraison
export interface Adresse {
  rue: string;                   // Rue et numéro
  ville: string;                 // Ville
  codePostal: string;            // Code postal
  gouvernorat: string;           // Gouvernorat (ex: Tunis, Sousse, Sfax)
}

// Données de connexion
export interface LoginCredentials {
  email: string;
  motDePasse: string;
}

// Données d'inscription
export interface RegisterData {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  telephone?: string;
}
