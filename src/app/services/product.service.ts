/**
 * SERVICE PRODUITS - ProductService
 * ==================================
 * Ce service gère toutes les opérations liées aux produits.
 * Il communique avec le backend (JSON Server) via HTTP.
 * 
 * CONCEPTS ANGULAR IMPORTANTS:
 * - @Injectable(): Décorateur qui permet l'injection de dépendances
 * - providedIn: 'root': Le service est un singleton disponible dans toute l'app
 * - HttpClient: Service Angular pour les requêtes HTTP
 * - Observable: Flux de données asynchrones (RxJS)
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { Product, Livre, Fourniture, Categorie } from '../models';

@Injectable({
  providedIn: 'root'  // Service disponible globalement (singleton)
})
export class ProductService {
  // URL de l'API backend (JSON Server)
  private apiUrl = 'http://localhost:3000';

  // Injection du HttpClient via la nouvelle méthode inject()
  private http = inject(HttpClient);

  /**
   * Récupère tous les produits
   * @returns Observable<Product[]> - Flux de données contenant la liste des produits
   */
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/produits`).pipe(
      catchError(this.handleError<Product[]>('getAllProducts', []))
    );
  }

  /**
   * Récupère tous les livres
   * @returns Observable<Livre[]>
   */
  getLivres(): Observable<Livre[]> {
    return this.http.get<Livre[]>(`${this.apiUrl}/livres`).pipe(
      catchError(this.handleError<Livre[]>('getLivres', []))
    );
  }

  /**
   * Récupère toutes les fournitures
   * @returns Observable<Fourniture[]>
   */
  getFournitures(): Observable<Fourniture[]> {
    return this.http.get<Fourniture[]>(`${this.apiUrl}/fournitures`).pipe(
      catchError(this.handleError<Fourniture[]>('getFournitures', []))
    );
  }

  /**
   * Récupère un produit par son ID
   * @param id - Identifiant du produit
   * @param type - Type de produit ('livres' ou 'fournitures')
   * @returns Observable<Product | undefined>
   */
  getProductById(id: number, type: 'livres' | 'fournitures'): Observable<Product | undefined> {
    return this.http.get<Product>(`${this.apiUrl}/${type}/${id}`).pipe(
      catchError(this.handleError<Product | undefined>('getProductById', undefined))
    );
  }

  /**
   * Recherche des produits par nom
   * @param searchTerm - Terme de recherche
   * @returns Observable<Product[]>
   */
  searchProducts(searchTerm: string): Observable<Product[]> {
    // Recherche dans les livres et fournitures
    return this.getAllProducts().pipe(
      map(products => products.filter(p => 
        p.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    );
  }

  /**
   * Filtre les produits par catégorie
   * @param categorie - Catégorie à filtrer
   * @returns Observable<Product[]>
   */
  getProductsByCategory(categorie: Categorie): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products.filter(p => p.categorie === categorie))
    );
  }

  /**
   * Récupère les produits en promotion
   * @returns Observable<Product[]>
   */
  getPromotions(): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => products.filter(p => p.enPromotion))
    );
  }

  /**
   * Récupère les nouveautés (produits ajoutés récemment)
   * @param limit - Nombre de produits à retourner
   * @returns Observable<Product[]>
   */
  getNouveautes(limit: number = 8): Observable<Product[]> {
    return this.getAllProducts().pipe(
      map(products => {
        // Trier par date d'ajout décroissante
        return products
          .sort((a, b) => new Date(b.dateAjout).getTime() - new Date(a.dateAjout).getTime())
          .slice(0, limit);
      })
    );
  }

  /**
   * Gestion des erreurs HTTP
   * @param operation - Nom de l'opération qui a échoué
   * @param result - Valeur par défaut à retourner
   */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} a échoué: ${error.message}`);
      // Retourner un résultat vide pour que l'app continue de fonctionner
      return of(result as T);
    };
  }
}
