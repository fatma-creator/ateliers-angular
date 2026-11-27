import { Component } from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  // Le lien "Admin" n'est affiché que pour un administrateur (@if)
  isAdmin = true;
}
