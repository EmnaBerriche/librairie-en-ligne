/**
 * CONFIGURATION DES ROUTES - app.routes.ts
 * =========================================
 * Ce fichier définit toutes les routes de l'application.
 * 
 * CONCEPTS ANGULAR:
 * - Routes: Tableau de configuration des URL vers les composants
 * - path: L'URL de la route (ex: 'livres' => /livres)
 * - component: Le composant à afficher pour cette route
 * - loadComponent: Chargement paresseux (lazy loading) pour optimiser les performances
 * - redirectTo: Redirection vers une autre route
 * - pathMatch: 'full' signifie que l'URL doit correspondre exactement
 * - canActivate: Guard pour protéger les routes (vérification avant accès)
 */

import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  // Route par défaut - redirige vers l'accueil
  {
    path: '',
    redirectTo: 'accueil',
    pathMatch: 'full'
  },

  // Page d'accueil
  {
    path: 'accueil',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Accueil - Librairie Tunisie'
  },

  // Catalogue des livres
  {
    path: 'livres',
    loadComponent: () => import('./pages/livres/livres.component').then(m => m.LivresComponent),
    title: 'Nos Livres - Librairie Tunisie'
  },

  // Catalogue des fournitures
  {
    path: 'fournitures',
    loadComponent: () => import('./pages/fournitures/fournitures.component').then(m => m.FournituresComponent),
    title: 'Fournitures Scolaires - Librairie Tunisie'
  },

  // Détail d'un produit (livre ou fourniture)
  {
    path: 'produit/:type/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
    title: 'Détail Produit - Librairie Tunisie'
  },

  // Panier
  {
    path: 'panier',
    loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent),
    title: 'Mon Panier - Librairie Tunisie'
  },

  // Page de contact
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact - Librairie Tunisie'
  },

  // Promotions (réutilise la page livres avec filtre)
  {
    path: 'promotions',
    loadComponent: () => import('./pages/livres/livres.component').then(m => m.LivresComponent),
    title: 'Promotions - Librairie Tunisie'
  },

  // Page de connexion
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    title: 'Connexion - Librairie Tunisie'
  },

  // Page d'inscription
  {
    path: 'inscription',
    loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent),
    title: 'Inscription - Librairie Tunisie'
  },

  // ============================================
  // ROUTES ADMIN - Protégées par adminGuard
  // ============================================
  // Ces routes ne sont accessibles qu'aux utilisateurs avec le rôle 'admin'
  
  // Dashboard Admin - Page principale d'administration
  {
    path: 'admin',
    loadComponent: () => import('./admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [adminGuard],
    title: 'Administration - Librairie Tunisie'
  },

  // Gestion des livres - CRUD complet
  {
    path: 'admin/livres',
    loadComponent: () => import('./admin/livres/admin-livres.component').then(m => m.AdminLivresComponent),
    canActivate: [adminGuard],
    title: 'Gestion Livres - Administration'
  },

  // Gestion des fournitures - CRUD complet
  {
    path: 'admin/fournitures',
    loadComponent: () => import('./admin/fournitures/admin-fournitures.component').then(m => m.AdminFournituresComponent),
    canActivate: [adminGuard],
    title: 'Gestion Fournitures - Administration'
  },

  // Gestion des utilisateurs - Attribution des rôles
  {
    path: 'admin/utilisateurs',
    loadComponent: () => import('./admin/users/admin-users.component').then(m => m.AdminUsersComponent),
    canActivate: [adminGuard],
    title: 'Gestion Utilisateurs - Administration'
  },

  // Gestion des commandes - Suivi et modification des commandes clients
  {
    path: 'admin/commandes',
    loadComponent: () => import('./admin/commandes/admin-commandes.component').then(m => m.AdminCommandesComponent),
    canActivate: [adminGuard],
    title: 'Gestion Commandes - Administration'
  },

  // Route 404 - Page non trouvée (wildcard)
  {
    path: '**',
    redirectTo: 'accueil'
  }
];
