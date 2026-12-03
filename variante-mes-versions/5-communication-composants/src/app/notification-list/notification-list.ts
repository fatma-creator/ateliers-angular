import { Component } from '@angular/core';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.html',
  styleUrl: './notification-list.css',
})
export class NotificationList {
  showNotifications = false;
  notifications = ['Une nouvelle conférence est disponible.', 'Sami vous a envoyé une invitation.'];

  toggle(): void {
    this.showNotifications = !this.showNotifications;
  }
}
