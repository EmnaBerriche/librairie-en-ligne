/**
 * BARREL EXPORT - Models
 * =======================
 * Ce fichier permet d'exporter tous les modèles depuis un seul point.
 * Facilite les imports dans le reste de l'application.
 * 
 * Au lieu de: import { Product } from './models/product.model';
 * On peut écrire: import { Product } from './models';
 */

export * from './product.model';
export * from './cart.model';
export * from './user.model';
export * from './order.model';
