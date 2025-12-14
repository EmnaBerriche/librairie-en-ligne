/**
 * COMPOSANT RACINE - AppComponent
 * ================================
 * C'est le composant principal de l'application Angular.
 * Il contient le layout global (Header + Contenu + Footer).
 * 
 * CONCEPTS ANGULAR:
 * - @Component: Décorateur qui définit un composant
 * - selector: 'app-root' - Balise HTML utilisée dans index.html
 * - imports: Liste des modules/composants utilisés (standalone components)
 * - RouterOutlet: Directive qui affiche le composant de la route active
 */

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <!-- 
      Structure de l'application:
      - Header: Navigation fixe en haut
      - Main: Contenu dynamique selon la route (RouterOutlet)
      - Footer: Pied de page
    -->
    <div class="app-container">
      <app-header></app-header>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
    }
  `]
})
export class App {
  title = 'Librairie Tunisie';
}
