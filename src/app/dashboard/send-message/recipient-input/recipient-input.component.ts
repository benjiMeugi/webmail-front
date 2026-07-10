import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { HttpRequestService } from '../../../core/http/http-request.service';
import { Contact } from '../../../application/models/contact';
import { apiRoutes } from '../../../application/routing/api-routes';
import { _response, IDefaultResponse } from '../../../application/response/response';
import { IQuery } from '../../../core/core/query';

@Component({
  selector: 'app-recipient-input',
  imports: [],
  templateUrl: './recipient-input.component.html',
  styleUrl: './recipient-input.component.scss'
})
export class RecipientInputComponent {
  private readonly client = inject(HttpRequestService);

  contact: Contact[] = [];
  @Input({ required: true }) label!: string;
  @Input() placeholder = 'Ajouter un destinataire';

  @Input() selecteds: Contact[] = [];
  @Output() selectedChange = new EventEmitter<Contact[]>();

  readonly queryText = signal('');
  readonly isOpen = signal(false);

  get selectedsContactsIds (): number[] {
    return this.selecteds.map((contact) => contact.id);
  }

  getData() {
    const queryParameters: IQuery = {
      query_: {
        select: ['id', 'name', 'email'],
        orWhere: [['name', 'like', '%' + this.queryText() + '%'], ['email', 'like', '%' + this.queryText() + '%']],
        whereNotIn: [['id', this.selectedsContactsIds]],
        orderBy: ['name', 'ASC'],
        limit: 20
      }
    };

    this.client.get<IDefaultResponse>(apiRoutes.contact, queryParameters).subscribe({
      next: (result) => {
        this.contact = _response.getResponseData(result);
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des données :', err);
      }
    });
  }

  onFocus(): void {
    this.isOpen.set(true);
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.queryText.set(value);
    this.isOpen.set(true);
    this.getData();
  }

  onBlurContainer(event: FocusEvent): void {
    const next = event.relatedTarget as HTMLElement | null;
    const container = (event.currentTarget as HTMLElement) ?? null;
    if (container && next && container.contains(next)) return;
    this.isOpen.set(false);
  }

  /**
   * permet de sélectionner un contact et de l'ajouter à la liste des destinataires sélectionnés.
   * @param contact 
   */
  pick(contact: Contact): void {
    this.selectedChange.emit([...this.selecteds, contact]);
    this.queryText.set('');
    this.isOpen.set(false);
    this.contact = [];
  }

  remove(contact: Contact): void {
    this.selectedChange.emit(this.selecteds.filter((c) => c.id !== contact.id));
  }

}
