import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-friends-list',
  imports: [FormsModule],
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css',
})
export class FriendsList {
  // Une seule variable liée aux 3 champs : two-way binding
  name = 'Ahmed';
  friends = ['Sami', 'Sarra', 'Amine'];
}
