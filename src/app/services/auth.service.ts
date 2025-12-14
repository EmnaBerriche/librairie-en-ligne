/**
 * SERVICE D'AUTHENTIFICATION - AuthService
 * ==========================================
 * Ce service gère toute la logique d'authentification:
 * - Connexion (login)
 * - Déconnexion (logout)
 * - Inscription (register)
 * - État de connexion de l'utilisateur
 * - Gestion des rôles (user/admin)
 * 
 * CONCEPTS ANGULAR:
 * - signal(): Pour stocker l'état de l'utilisateur connecté
 * - computed(): Pour calculer si l'utilisateur est connecté
 * - localStorage: Pour persister la session entre les rechargements
 */

import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of, switchMap } from 'rxjs';

/**
 * Type pour les rôles utilisateur
 */
export type UserRole = 'user' | 'admin';

/**
 * Interface pour l'utilisateur authentifié
 */
export interface AuthUser {
  id?: number | string;
  name: string;
  email: string;
  password?: string;
  role?: UserRole;        // Rôle: 'user' ou 'admin'
  telephone?: string;
  dateInscription?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000';
  private http = inject(HttpClient);

  /**
   * Signal privé contenant l'utilisateur actuellement connecté
   * null = pas connecté
   */
  private _currentUser = signal<AuthUser | null>(null);

  /**
   * Signal public pour lire l'utilisateur (lecture seule)
   * Utilisé dans le header pour afficher le nom
   */
  currentUser = this._currentUser.asReadonly();

  /**
   * Computed: Vérifie si un utilisateur est connecté
   * Se met à jour automatiquement quand currentUser change
   */
  isAuthenticated = computed(() => this._currentUser() !== null);

  /**
   * Computed: Vérifie si l'utilisateur connecté est admin
   */
  isAdmin = computed(() => this._currentUser()?.role === 'admin');

  constructor() {
    // Au démarrage, vérifier si un utilisateur est déjà connecté (localStorage)
    this.loadUserFromStorage();
  }

  /**
   * CONNEXION - Vérifie les identifiants et connecte l'utilisateur
   * @param email - Email de l'utilisateur
   * @param password - Mot de passe
   * @returns Observable<boolean> - true si connexion réussie
   */
  login(email: string, password: string): Observable<boolean> {
    return this.http.get<AuthUser[]>(`${this.apiUrl}/users?email=${email}`).pipe(
      map(users => {
        const user = users.find(u => u.password === password);
        
        if (user) {
          const userWithoutPassword = { ...user };
          delete userWithoutPassword.password;
          
          this._currentUser.set(userWithoutPassword);
          this.saveUserToStorage(userWithoutPassword);
          return true;
        }
        
        return false;
      }),
      catchError(error => {
        console.error('Erreur de connexion:', error);
        return of(false);
      })
    );
  }

  /**
   * INSCRIPTION - Crée un nouveau compte utilisateur
   * @param name - Nom complet de l'utilisateur
   * @param email - Email de l'utilisateur
   * @param password - Mot de passe
   * @returns Observable<boolean> - true si inscription réussie
   */
  register(name: string, email: string, password: string): Observable<boolean> {
    return this.http.get<AuthUser[]>(`${this.apiUrl}/users?email=${email}`).pipe(
      switchMap(existingUsers => {
        if (existingUsers.length > 0) {
          return of(false);
        }
        
        const newUser: AuthUser = {
          name: name,
          email: email,
          password: password,
          role: 'user',  // Par défaut, nouveau utilisateur = user (pas admin)
          dateInscription: new Date().toISOString().split('T')[0]
        };

        return this.http.post<AuthUser>(`${this.apiUrl}/users`, newUser).pipe(
          map(createdUser => {
            const userWithoutPassword = { ...createdUser };
            delete userWithoutPassword.password;
            
            this._currentUser.set(userWithoutPassword);
            this.saveUserToStorage(userWithoutPassword);
            return true;
          }),
          catchError(() => of(false))
        );
      }),
      catchError(error => {
        console.error('Erreur d\'inscription:', error);
        return of(false);
      })
    );
  }

  /**
   * DÉCONNEXION - Déconnecte l'utilisateur
   */
  logout(): void {
    this._currentUser.set(null);
    localStorage.removeItem('currentUser');
  }

  /**
   * Sauvegarde l'utilisateur dans localStorage
   */
  private saveUserToStorage(user: AuthUser): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  /**
   * Charge l'utilisateur depuis localStorage au démarrage
   */
  private loadUserFromStorage(): void {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        this._currentUser.set(JSON.parse(savedUser));
      } catch (e) {
        console.error('Erreur lors du chargement de l\'utilisateur:', e);
        localStorage.removeItem('currentUser');
      }
    }
  }

  /**
   * Vérifie si un email est déjà utilisé
   */
  checkEmailExists(email: string): Observable<boolean> {
    return this.http.get<AuthUser[]>(`${this.apiUrl}/users?email=${email}`).pipe(
      map(users => users.length > 0),
      catchError(() => of(false))
    );
  }
}
