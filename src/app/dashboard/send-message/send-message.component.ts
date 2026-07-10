import { Component, computed, effect, EventEmitter, inject, Output, signal } from '@angular/core';
import { RecipientInputComponent } from './recipient-input/recipient-input.component';
import { Recipient } from '../../application/models/recipient';
import { Contact } from '../../application/models/contact';
import { Message } from '../../application/models/message';
import { HttpRequestService } from '../../core/http/http-request.service';
import { AccountService } from '../../application/services/account.service';
import { IQuery } from '../../core/core/query';
import { apiRoutes } from '../../application/routing/api-routes';
import { Folder } from '../../application/models/folder';
import { _response } from '../../application/response/response';

@Component({
  selector: 'app-send-message',
  imports: [RecipientInputComponent],
  templateUrl: './send-message.component.html',
  styleUrl: './send-message.component.scss'
})
export class SendMessageComponent {
  @Output() close = new EventEmitter<void>();
  private client = inject(HttpRequestService);
  private account = inject(AccountService);
  private folder: Folder | null = null;

  readonly to = signal<any[]>([]);
  readonly cc = signal<any[]>([]);
  readonly cci = signal<any[]>([]);
  readonly subject = signal('');
  readonly body = signal('');

  readonly isCcOpen = signal(false);
  readonly isCciOpen = signal(false);
  // --- Signaux pour la gestion des validations ---
  readonly isSubmitted = signal(false);

  // Un computed recalcule automatiquement la validité dès qu'un signal change
  readonly isFormValid = computed(() => {
    const hasTo = this.to().length > 0;
    const hasSubject = this.subject().trim().length > 0;
    const hasBody = this.body().trim().length > 0;

    return hasTo && hasSubject && hasBody;
  });

  // Raccourcis pratiques pour savoir si un champ spécifique est en erreur
  readonly showToError = computed(() => this.isSubmitted() && this.to().length === 0);
  readonly showSubjectError = computed(() => this.isSubmitted() && this.subject().trim().length === 0);
  readonly showBodyError = computed(() => this.isSubmitted() && this.body().trim().length === 0);
  
  constructor() {
    effect(() => {
      const accountId = this.account.currentAccount()?.id;
      if (accountId != null) {
        this.getFolder(accountId);
      }
    });
  }
  

  toggleCc(): void {
    this.isCcOpen.update((v) => !v);
  }

  toggleCci(): void {
    this.isCciOpen.update((v) => !v);
  }

  onSubjectInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.subject.set(value);
  }

  onBodyInput(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    this.body.set(value);
  }

  getFolder(accountId: number) {
    const params: IQuery = { query_: { where: [['mail_account_id', '=', accountId]] } };

    this.client.get<any>(apiRoutes.folder, params).subscribe({
      next: (result) => {
        this.folder = _response.getResponseData(result).find((folder: Folder) => folder.type === 'SENT') || null;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des données :', err);
      }
    });
  }

  onSend(): void {
    // 1. On marque le formulaire comme soumis
    this.isSubmitted.set(true);

    // 2. On bloque l'envoi si le computed dit que ce n'est pas valide
    if (!this.isFormValid()) {
      console.warn("Formulaire invalide, envoi annulé.");
      return; 
    }
    const recipients: Recipient[] = [
      ...this.to().map((contact: Contact): Recipient => ({
        type: "to",
        email: contact.email,
        name: contact.name,
        contact_id: contact.id,
      })),
      ...this.cc().map((contact: Contact): Recipient => ({
        type: "cc",
        email: contact.email,
        name: contact.name,
        contact_id: contact.id,
      })),
      ...this.cci().map((contact: Contact): Recipient => ({
        type: "bcc",
        email: contact.email,
        name: contact.name,
        contact_id: contact.id,
      })),
    ];

    const data: Message = {
      subject: this.subject(),
      body_text: this.body(),
      type: 'direct',
      is_read: true,
      is_flagged: false,
      is_answered: false,
      is_forwarded: false,
      folder_id: this.folder?.id || 0,
      status: 'sending',
      from: this.account.currentAccount()?.email || '',
      recipients: recipients
    };
    
    this.client.post<Message>(apiRoutes.message, data).subscribe({
      next: (result) => {
        console.log('Message envoyé avec succès :', result);
        this.close.emit();
      },
      error: (err) => {
        console.error('Erreur lors de l\'envoi du message :', err);
      }
    });

  }
}
