# 📚 Librairie Tunisie - Site E-commerce Angular

Un site web de librairie en ligne professionnel développé avec Angular 20+. Ce projet propose une expérience d'achat complète avec gestion des livres, fournitures scolaires, panier et plus encore.

**Prix en Dinar Tunisien (TND) 🇹🇳**

---

## 📋 Table des matières

1. [Structure du projet](#-structure-du-projet)
2. [Concepts Angular expliqués](#-concepts-angular-expliqués)
3. [Installation et lancement](#-installation-et-lancement)
4. [Explication détaillée du code](#-explication-détaillée-du-code)
5. [Architecture de l'application](#-architecture-de-lapplication)

---

## 📁 Structure du projet

```
librairie-en-ligne/
├── src/
│   ├── app/
│   │   ├── components/          # Composants réutilisables
│   │   │   ├── header/          # Barre de navigation
│   │   │   ├── footer/          # Pied de page
│   │   │   └── product-card/    # Carte produit
│   │   │
│   │   ├── pages/               # Pages de l'application
│   │   │   ├── home/            # Page d'accueil
│   │   │   ├── livres/          # Catalogue des livres
│   │   │   ├── fournitures/     # Catalogue fournitures
│   │   │   ├── product-detail/  # Détail d'un produit
│   │   │   ├── cart/            # Panier
│   │   │   └── contact/         # Page de contact
│   │   │
│   │   ├── models/              # Interfaces TypeScript
│   │   │   ├── product.model.ts # Modèle Produit, Livre, Fourniture
│   │   │   ├── cart.model.ts    # Modèle Panier
│   │   │   └── user.model.ts    # Modèle Utilisateur
│   │   │
│   │   ├── services/            # Services (logique métier)
│   │   │   ├── product.service.ts  # Gestion des produits
│   │   │   └── cart.service.ts     # Gestion du panier
│   │   │
│   │   ├── app.routes.ts        # Configuration des routes
│   │   ├── app.config.ts        # Configuration de l'app
│   │   └── app.ts               # Composant racine
│   │
│   ├── styles.scss              # Styles globaux
│   └── index.html               # Page HTML principale
│
├── db.json                      # Base de données JSON (backend)
└── package.json                 # Dépendances npm
```

---

## 🎓 Concepts Angular expliqués

### 1. **Composants (Components)**

Un composant est la brique de base d'Angular. Il combine:
- **Template** (HTML) : la vue
- **Classe TypeScript** : la logique
- **Styles** (CSS/SCSS) : le design

```typescript
@Component({
  selector: 'app-header',     // Balise HTML pour utiliser ce composant
  standalone: true,           // Composant autonome (pas besoin de module)
  imports: [...],             // Dépendances
  template: `...`,            // HTML du composant
  styles: [`...`]             // CSS du composant
})
export class HeaderComponent {
  // Logique ici
}
```

### 2. **Services et Injection de Dépendances**

Les services contiennent la logique métier réutilisable:

```typescript
@Injectable({
  providedIn: 'root'  // Disponible dans toute l'app (singleton)
})
export class CartService {
  // Méthodes pour gérer le panier
}
```

**Injection dans un composant:**
```typescript
export class CartComponent {
  // Méthode moderne (Angular 14+)
  cartService = inject(CartService);
}
```

### 3. **Signals (Nouvelle API de réactivité)**

Les Signals sont la nouvelle façon de gérer l'état réactif dans Angular:

```typescript
// Créer un signal
items = signal<Product[]>([]);

// Lire la valeur
console.log(this.items());

// Modifier la valeur
this.items.set([newProduct]);

// Valeur calculée (se met à jour automatiquement)
totalItems = computed(() => this.items().length);
```

### 4. **Routing (Navigation)**

Le routing permet de naviguer entre les pages:

```typescript
// Dans app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: HomeComponent },
  { path: 'livres', component: LivresComponent },
  { path: 'produit/:type/:id', component: ProductDetailComponent }, // Paramètre dynamique
  { path: '**', redirectTo: 'accueil' } // Route 404
];
```

**Navigation depuis le template:**
```html
<a routerLink="/livres">Voir les livres</a>
<a [routerLink]="['/produit', 'livres', product.id]">Voir détails</a>
```

### 5. **@Input() et @Output()**

Communication entre composants:

```typescript
// PARENT -> ENFANT avec @Input()
@Input() product!: Product;  // Reçoit des données du parent

// ENFANT -> PARENT avec @Output()
@Output() addedToCart = new EventEmitter<Product>();

// Utilisation dans le parent
<app-product-card 
  [product]="monProduit"           // Input
  (addedToCart)="onAdded($event)"  // Output
/>
```

### 6. **Observables et HttpClient**

Pour les appels API:

```typescript
// Service
getAllProducts(): Observable<Product[]> {
  return this.http.get<Product[]>('http://localhost:3000/produits');
}

// Composant
this.productService.getAllProducts().subscribe(products => {
  this.products.set(products);
});
```

### 7. **Directives de contrôle de flux (@if, @for)**

Nouvelle syntaxe Angular 17+:

```html
<!-- Condition -->
@if (product.enPromotion) {
  <span class="badge">Promo!</span>
}

<!-- Boucle -->
@for (product of products(); track product.id) {
  <app-product-card [product]="product" />
} @empty {
  <p>Aucun produit trouvé</p>
}
```

---

## 🚀 Installation et lancement

### Prérequis
- Node.js (v18+)
- npm

### Installation

```bash
# Aller dans le dossier du projet
cd librairie-en-ligne

# Installer les dépendances
npm install
```

### Lancement

**Option 1: Tout en une commande**
```bash
npm run start:all
```

**Option 2: Séparément**
```bash
# Terminal 1 - Backend (API)
npm run backend

# Terminal 2 - Frontend (Angular)
npm start
```

### URLs
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000
  - Livres: http://localhost:3000/livres
  - Fournitures: http://localhost:3000/fournitures

---

## 📖 Explication détaillée du code

### Modèles (Interfaces TypeScript)

Les interfaces définissent la structure des données:

```typescript
// product.model.ts
export interface Product {
  id: number;           // Identifiant unique
  nom: string;          // Nom du produit
  prix: number;         // Prix en TND
  stock: number;        // Quantité disponible
  // ...
}

// Livre hérite de Product
export interface Livre extends Product {
  auteur: string;
  isbn: string;
  // ...
}
```

### Service Produits

Gère les appels API pour récupérer les produits:

```typescript
@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  getLivres(): Observable<Livre[]> {
    return this.http.get<Livre[]>(`${this.apiUrl}/livres`);
  }
}
```

### Service Panier

Utilise les Signals pour une gestion réactive:

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  // État du panier
  private cartItems = signal<CartItem[]>([]);

  // Valeurs calculées automatiquement
  totalItems = computed(() => 
    this.cartItems().reduce((sum, item) => sum + item.quantite, 0)
  );

  totalPrix = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.product.prix * item.quantite, 0)
  );

  // Ajouter au panier
  addToCart(product: Product): void {
    // ... logique
    this.saveCartToStorage(); // Persiste dans localStorage
  }
}
```

### Composant Page d'accueil

```typescript
@Component({...})
export class HomeComponent implements OnInit {
  productService = inject(ProductService);
  
  promotions = signal<Product[]>([]);
  nouveautes = signal<Livre[]>([]);

  // Appelé après l'initialisation
  ngOnInit(): void {
    this.loadPromotions();
    this.loadNouveautes();
  }

  private loadPromotions(): void {
    this.productService.getPromotions().subscribe(products => {
      this.promotions.set(products);
    });
  }
}
```

---

## 🏗 Architecture de l'application

```
┌─────────────────────────────────────────────┐
│                  App (Root)                 │
│  ┌─────────────────────────────────────┐   │
│  │             HEADER                   │   │
│  │  Logo | Recherche | Panier | Menu   │   │
│  └─────────────────────────────────────┘   │
│  ┌─────────────────────────────────────┐   │
│  │          ROUTER OUTLET              │   │
│  │  (Contenu dynamique selon l'URL)    │   │
│  │                                      │   │
│  │   /accueil    → HomeComponent        │   │
│  │   /livres     → LivresComponent      │   │
│  │   /fournitures→ FournituresComponent │   │
│  │   /panier     → CartComponent        │   │
│  │   /contact    → ContactComponent     │   │
│  │                                      │   │
│  └─────────────────────────────────────┘   │
│  ┌─────────────────────────────────────┐   │
│  │             FOOTER                   │   │
│  │  Liens | Contact | Social | ©       │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

### Flux de données

```
┌──────────────┐     HTTP      ┌──────────────┐
│   Backend    │◄─────────────►│   Services   │
│  (db.json)   │               │  (Angular)   │
└──────────────┘               └──────┬───────┘
                                      │
                               Signals/Observables
                                      │
                               ┌──────▼───────┐
                               │  Components  │
                               │  (Pages)     │
                               └──────────────┘
```

---

## 🔧 Technologies utilisées

- **Angular 20+** - Framework frontend
- **TypeScript** - Langage de programmation
- **SCSS** - Préprocesseur CSS
- **JSON Server** - Backend REST simulé
- **Font Awesome** - Icônes
- **RxJS** - Programmation réactive

---

## ✨ Fonctionnalités

- ✅ Page d'accueil avec promotions et nouveautés
- ✅ Catalogue de livres avec filtres
- ✅ Catalogue de fournitures scolaires
- ✅ Page détail produit
- ✅ Panier d'achat persistant (localStorage)
- ✅ Recherche de produits
- ✅ Design responsive (mobile-friendly)
- ✅ Prix en Dinar Tunisien (TND)

---

## 📞 Support

Pour toute question sur le code, référez-vous aux commentaires détaillés dans chaque fichier source.

**Bonne chance pour votre présentation! 🎓**
