import { Component, effect, EventEmitter, inject, Input, Output } from '@angular/core';
import { Folder } from '../../application/models/folder';
import { HttpRequestService } from '../../core/http/http-request.service';
import { _response } from '../../application/response/response';
import { MailService } from '../../application/services/mail.service';
import { apiRoutes } from '../../application/routing/api-routes';
import { SpinnerLoaderOverlayComponent } from '../spinner-loader-overlay/spinner-loader-overlay.component';
import { AccountService } from '../../application/services/account.service';
import { IQuery } from '../../core/core/query';

@Component({
  selector: 'app-sidebar',
  imports: [SpinnerLoaderOverlayComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  host: {
    class: 'flex flex-col min-h-0 h-full'
  }
})
export class SidebarComponent {

  @Input() isOpen = true;
  @Output() newMessageClicked = new EventEmitter<void>();
  private client = inject(HttpRequestService);
  private mailService = inject(MailService);
  private account = inject(AccountService);

  readonly folders: Folder[] = [];
  activeFolderId = 0;
  isLoading = false;

  constructor() {
    effect(() => {
      const accountId = this.account.currentAccount()?.id;
      if (accountId != null) {
        this.getFolders(accountId);
      }
    });
  }
  
  get systemFolders(): Folder[] {
    return this.folders.filter(folder => folder.type !== 'CUSTOM');
  }

  get customFolders(): Folder[] {
    return this.folders.filter(folder => folder.type === 'CUSTOM');
  }

  selectFolder(folderId: number): void {
    this.activeFolderId = folderId;
    this.mailService.changeCurrentFolder(this.folders.find(folder => folder.id === folderId) || null);
  }

  getFolders(accountId: number) {
    this.isLoading = true;
    const params: IQuery = { query_: { where: [['mail_account_id', '=', accountId]] } };

    this.client.get<any>(apiRoutes.folder, params).subscribe({
      next: (result) => {
        this.folders.push(..._response.getResponseData(result));
        if (this.folders.length > 0 && this.activeFolderId === 0) {
          this.activeFolderId = this.folders.find(folder => folder.type === 'INBOX')?.id || this.folders[0].id;
          this.mailService.changeCurrentFolder(this.folders.find(folder => folder.id === this.activeFolderId) || null);
        }
        this.isLoading = false;

      },
      error: (err) => {
        console.error('Erreur lors de la récupération des dossiers :', err);
        this.isLoading = false;
      }
    });
  }

}
