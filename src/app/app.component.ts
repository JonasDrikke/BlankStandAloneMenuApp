import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonItem, IonMenu, IonTitle, IonHeader, IonToolbar, IonContent, IonLabel, IonList, IonButtons,IonMenuButton,IonMenuToggle, IonButton, IonIcon,} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, IonItem, IonMenu, IonTitle, IonHeader, IonToolbar, IonContent, IonLabel, IonList, IonButtons,IonMenuButton, RouterLink,IonMenuToggle,IonButton,IonIcon,],

})
export class AppComponent {
darkMode = false;

  constructor() {}
  }

