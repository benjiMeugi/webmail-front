import { Component, effect, inject } from '@angular/core';
import { MailService } from '../../application/services/mail.service';
import { Message } from '../../application/models/message';
import { _response, IDefaultResponse, PaginateResponse } from '../../application/response/response';
import { HttpRequestService } from '../../core/http/http-request.service';
import { IQuery, IWrapQuery } from '../../core/core/query';
import { Folder } from '../../application/models/folder';
import { apiRoutes } from '../../application/routing/api-routes';
import { MessageListItemComponent } from '../message-list-item/message-list-item.component';
import { PaginationComponent } from '../../core/reusable-components/pagination/pagination.component';
import { SpinnerLoaderOverlayComponent } from '../../partials/spinner-loader-overlay/spinner-loader-overlay.component';
import { SearchFilterComponent, SearchFilters } from '../search-filter/search-filter.component';

@Component({
  selector: 'app-message-list',
  imports: [MessageListItemComponent, PaginationComponent, SpinnerLoaderOverlayComponent, SearchFilterComponent],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.scss',
  host: {
    class: 'flex flex-col min-h-0 h-full',
  },
})
export class MessageListComponent {
  private mailService = inject(MailService);
  private client = inject(HttpRequestService);
  paginatedData: PaginateResponse = new PaginateResponse();
  folder: Folder | null = null;
  message: Message | null = null;
  messagesQueryParams: IWrapQuery = {
    page: 1,
    per_page: 10,
    query_: {
      where: [],
      orderBy:['created_at', 'DESC'],
    }
  };
  isLoading = false;
  isUnreadFilterActive = false;
  isFilterPanelOpen = false;
  activeFilters: SearchFilters | null = null;

  constructor() {
    effect(() => {
      this.messagesQueryParams.page = 1;
      this.getData();
    });
  }

  getData(param?: any) {
    this.isLoading = true;
    this.isUnreadFilterActive = false;
    this.folder = this.mailService.currentFolder();
    if (this.folder == null) return;

    this.messagesQueryParams.query_ = {
      where: [['folder_id', '=', this.folder.id]],
      with: ['attachements'],
      orderBy:['created_at', 'DESC'],
    };

    if (param && param == 'unread') {
      this.messagesQueryParams.query_?.where?.push(['is_read', '=', false]);
      this.isUnreadFilterActive = true;
    }

    this.folder = this.mailService.currentFolder();

    this.client.get<IDefaultResponse>(apiRoutes.message, this.messagesQueryParams).subscribe({
      next: (result) => {
        this.paginatedData = _response.getResponseData(result);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des messages :', err);
      }
    });

  }

  onSelectMessageId(id: number) {
    const query: IQuery = { query_: { with: ['attachements', 'parent', 'children'] } }
    this.client.get<IDefaultResponse>(apiRoutes.message + '/' + id, query).subscribe({
      next: (result) => {
        this.message = _response.getResponseData(result);
        this.mailService.changeCurrentMessage(this.message);
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du message :', err);
      }
    });
  }

  onPageChange(page: number) {
    this.messagesQueryParams.page = page;
    this.getData();
  }

  onPerPageChange(perPage: number) {
    this.messagesQueryParams.per_page = perPage;
    this.getData();
  }

  toggleFilterPanel(): void {
    this.isFilterPanelOpen = !this.isFilterPanelOpen;
  }

  onSearchSubmit(filters: SearchFilters): void {
    this.activeFilters = filters;
    this.isFilterPanelOpen = false;
    // TODO: appeler getData() avec ces filtres injectés dans le where de IWrapQuery
  }

  removeFilter(key: 'query' | 'date'): void {
    if (!this.activeFilters) return;
    if (key === 'query') this.activeFilters.query = '';
    if (key === 'date') {
      this.activeFilters.dateFrom = null;
      this.activeFilters.dateTo = null;
    }
    // TODO: relancer getData() avec les filtres mis à jour
  }

  clearAllFilters(): void {
    this.activeFilters = null;
    // TODO: relancer getData() sans filtre
  }

  closeFilterPanelIfOutside(event: FocusEvent): void {
  const next = event.relatedTarget as HTMLElement | null;
  const container = event.currentTarget as HTMLElement;
  if (next && container.contains(next)) return;
  this.isFilterPanelOpen = false;
}
}
