import { Component } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // Texte saisi dans la zone de recherche (two-way binding avec ngModel)
  searchText = '';

  conferences: Conference[] = [
    { id: 1, title: 'Angular 21 Conference', description: 'Découverte des nouveautés d\'Angular 21.',
      date: '2027-11-15', place: 'Tunis', maxParticipants: 100, nbParticipants: 75 },
    { id: 2, title: 'Signals Workshop', description: 'Atelier pratique sur les Signals Angular.',
      date: '2027-11-30', place: 'Ariana', maxParticipants: 50, nbParticipants: 44 },
    { id: 3, title: 'Web Conference', description: 'Les tendances du développement web.',
      date: '2027-11-20', place: 'Sousse', maxParticipants: 80, nbParticipants: 80 },
  ];

  // Conférences à venir dont le titre contient le texte recherché
  get filteredConferences(): Conference[] {
    const now = new Date();
    const search = this.searchText.trim().toLowerCase();
    return this.conferences.filter(
      (c) => new Date(c.date) >= now && c.title.toLowerCase().includes(search),
    );
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  // vert : disponible / orangé : moins de 10 places / rouge : complet
  buttonClass(c: Conference): string {
    const remaining = this.remainingPlaces(c);
    if (remaining === 0) return 'btn-red';
    if (remaining < 10) return 'btn-orange';
    return 'btn-green';
  }

  register(c: Conference): void {
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
    }
  }
}
