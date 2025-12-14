/**
 * SERVICE ADMIN - Gestion administrative
 * =======================================
 * Ce service contient toutes les opérations CRUD pour l'administration:
 * - Gestion des produits (livres et fournitures)
 * - Gestion des utilisateurs
 * - Statistiques
 * 
 * CRUD = Create, Read, Update, Delete
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { Livre, Fourniture } from '../models';
import { AuthUser } from './auth.service';

/**
 * Interface pour les statistiques du dashboard
 */
export interface DashboardStats {
  totalLivres: number;
  totalFournitures: number;
  totalUsers: number;
  totalStock: number;
  produitsEnPromo: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:3000';
  private http = inject(HttpClient);

  // ==================== STATISTIQUES ====================

  /**
   * Récupère les statistiques pour le dashboard admin
   */
  getDashboardStats(): Observable<DashboardStats> {
    return forkJoin({
      livres: this.http.get<Livre[]>(`${this.apiUrl}/livres`),
      fournitures: this.http.get<Fourniture[]>(`${this.apiUrl}/fournitures`),
      users: this.http.get<AuthUser[]>(`${this.apiUrl}/users`)
    }).pipe(
      map(({ livres, fournitures, users }) => {
        const allProducts = [...livres, ...fournitures];
        return {
          totalLivres: livres.length,
          totalFournitures: fournitures.length,
          totalUsers: users.filter(u => u.role !== 'admin').length,
          totalStock: allProducts.reduce((sum, p) => sum + p.stock, 0),
          produitsEnPromo: allProducts.filter(p => p.enPromotion).length
        };
      })
    );
  }

  // ==================== GESTION DES LIVRES ====================

  /**
   * Récupère tous les livres
   */
  getAllLivres(): Observable<Livre[]> {
    return this.http.get<Livre[]>(`${this.apiUrl}/livres`);
  }

  /**
   * Récupère un livre par son ID
   */
  getLivreById(id: number): Observable<Livre> {
    return this.http.get<Livre>(`${this.apiUrl}/livres/${id}`);
  }

  /**
   * Crée un nouveau livre
   */
  createLivre(livre: Omit<Livre, 'id'>): Observable<Livre> {
    return this.http.post<Livre>(`${this.apiUrl}/livres`, livre);
  }

  /**
   * Met à jour un livre existant
   */
  updateLivre(id: number, livre: Partial<Livre>): Observable<Livre> {
    return this.http.patch<Livre>(`${this.apiUrl}/livres/${id}`, livre);
  }

  /**
   * Supprime un livre
   */
  deleteLivre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/livres/${id}`);
  }

  // ==================== GESTION DES FOURNITURES ====================

  /**
   * Récupère toutes les fournitures
   */
  getAllFournitures(): Observable<Fourniture[]> {
    return this.http.get<Fourniture[]>(`${this.apiUrl}/fournitures`);
  }

  /**
   * Récupère une fourniture par son ID
   */
  getFournitureById(id: number): Observable<Fourniture> {
    return this.http.get<Fourniture>(`${this.apiUrl}/fournitures/${id}`);
  }

  /**
   * Crée une nouvelle fourniture
   */
  createFourniture(fourniture: Omit<Fourniture, 'id'>): Observable<Fourniture> {
    return this.http.post<Fourniture>(`${this.apiUrl}/fournitures`, fourniture);
  }

  /**
   * Met à jour une fourniture existante
   */
  updateFourniture(id: number, fourniture: Partial<Fourniture>): Observable<Fourniture> {
    return this.http.patch<Fourniture>(`${this.apiUrl}/fournitures/${id}`, fourniture);
  }

  /**
   * Supprime une fourniture
   */
  deleteFourniture(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/fournitures/${id}`);
  }

  // ==================== GESTION DES UTILISATEURS ====================

  /**
   * Récupère tous les utilisateurs
   */
  getAllUsers(): Observable<AuthUser[]> {
    return this.http.get<AuthUser[]>(`${this.apiUrl}/users`);
  }

  /**
   * Récupère un utilisateur par son ID
   */
  getUserById(id: number | string): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${this.apiUrl}/users/${id}`);
  }

  /**
   * Met à jour un utilisateur
   */
  updateUser(id: number | string, user: Partial<AuthUser>): Observable<AuthUser> {
    return this.http.patch<AuthUser>(`${this.apiUrl}/users/${id}`, user);
  }

  /**
   * Supprime un utilisateur
   */
  deleteUser(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  /**
   * Change le rôle d'un utilisateur
   */
  changeUserRole(id: number | string, role: 'user' | 'admin'): Observable<AuthUser> {
    return this.http.patch<AuthUser>(`${this.apiUrl}/users/${id}`, { role });
  }
}
