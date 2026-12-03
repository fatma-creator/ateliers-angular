import { Component, input, output } from '@angular/core';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-details',
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Parent -> enfant : la conférence sélectionnée
  conference = input<Conference | null>(null);

  // Enfant -> parent : demande d'inscription
  registered = output<Conference>();
}
