/**
 * SERVICE COMMANDES - order.service.ts
 * =====================================
 * Service pour gérer toutes les opérations sur les commandes.
 * Utilisé principalement par l'admin pour le suivi des commandes clients.
 * 
 * CONCEPTS ANGULAR:
 * - HttpClient: Pour les requêtes HTTP vers json-server
 * - Observable: Flux de données asynchrones
 * - Injectable: Permet l'injection de dépendances
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderStatus } from '../models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/commandes';

  // ========== LECTURE ==========

  /**
   * Récupérer toutes les commandes
   */
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  /**
   * Récupérer une commande par son ID
   */
  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`);
  }

  /**
   * Récupérer les commandes d'un utilisateur spécifique
   */
  getOrdersByUserId(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}?userId=${userId}`);
  }

  /**
   * Récupérer les commandes par statut
   */
  getOrdersByStatus(status: OrderStatus): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}?status=${status}`);
  }

  // ========== CRÉATION ==========

  /**
   * Créer une nouvelle commande
   */
  createOrder(order: Omit<Order, 'id'>): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, order);
  }

  // ========== MISE À JOUR ==========

  /**
   * Mettre à jour une commande complète
   */
  updateOrder(id: number, order: Partial<Order>): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/${id}`, {
      ...order,
      dateModification: new Date()
    });
  }

  /**
   * Mettre à jour le statut d'une commande
   */
  updateOrderStatus(id: number, status: OrderStatus, notes?: string): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/${id}`, {
      status,
      notes: notes || '',
      dateModification: new Date()
    });
  }

  // ========== SUPPRESSION ==========

  /**
   * Supprimer une commande
   */
  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // ========== STATISTIQUES ==========

  /**
   * Calculer le nombre de commandes par statut
   */
  getOrderStats(): Observable<Order[]> {
    return this.getAllOrders();
  }
}
