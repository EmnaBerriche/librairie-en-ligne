/**
 * CONFIGURATION DE L'APPLICATION - app.config.ts
 * ===============================================
 * Ce fichier configure les providers globaux de l'application.
 * 
 * CONCEPTS ANGULAR:
 * - ApplicationConfig: Type de configuration pour l'application
 * - providers: Services disponibles dans toute l'application
 * - provideRouter: Configure le système de routing
 * - provideHttpClient: Configure le client HTTP pour les requêtes API
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Gestion des erreurs globales
    provideBrowserGlobalErrorListeners(),
    
    // Mode Zoneless (nouvelle fonctionnalité Angular pour de meilleures performances)
    provideZonelessChangeDetection(),
    
    // Configuration du router avec transitions de vue animées
    provideRouter(routes, withViewTransitions()),
    
    // Configuration du client HTTP pour les appels API
    provideHttpClient(withFetch())
  ]
};
