/**
 * GUARD ADMIN - Protection des routes administrateur
 * ===================================================
 * Ce guard protège les routes réservées aux administrateurs.
 * 
 * CONCEPTS ANGULAR:
 * - CanActivateFn: Fonction qui détermine si une route peut être activée
 * - inject(): Injection de dépendances dans une fonction
 * - Router: Pour rediriger si non autorisé
 * 
 * UTILISATION:
 * Dans app.routes.ts:
 * { path: 'admin', canActivate: [adminGuard], component: ... }
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard fonctionnel pour vérifier si l'utilisateur est admin
 * Retourne true si admin, sinon redirige vers l'accueil
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Vérifier si l'utilisateur est connecté ET est admin
  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true;  // Accès autorisé
  }

  // Si pas connecté, rediriger vers login
  if (!authService.isAuthenticated()) {
    router.navigate(['/login'], { 
      queryParams: { returnUrl: state.url }  // Sauvegarder l'URL demandée
    });
    return false;
  }

  // Si connecté mais pas admin, rediriger vers accueil avec message
  router.navigate(['/accueil']);
  return false;
};

/**
 * Guard pour vérifier si l'utilisateur est connecté (user ou admin)
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Rediriger vers login
  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};
