import { Component, signal } from '@angular/core';
import { NavbarComponent } from '../partials/navbar/navbar.component';
import { SidebarComponent } from '../partials/sidebar/sidebar.component';
import { MessageListComponent } from './message-list/message-list.component';
import { MessageDetailComponent } from './message-detail/message-detail.component';
import { SendMessageComponent } from './send-message/send-message.component';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, SidebarComponent, MessageListComponent, MessageDetailComponent, SendMessageComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly isSidebarOpen = signal(true);
  readonly isSendMessageComponentOpen = signal(false);

  toggleSidebar(): void {
    this.isSidebarOpen.update((v) => !v);
  }

  openSendMessageComponent(): void {
    this.isSendMessageComponentOpen.set(true);
  }

  closeSendMessageComponent(): void {
    this.isSendMessageComponentOpen.set(false);
  }

  onSend(payload: unknown): void {
    console.log('Message envoyé (mock) :', payload);
    this.closeSendMessageComponent();
  }
}
