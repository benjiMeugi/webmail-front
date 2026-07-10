import { inject, Injectable, signal } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { MailAccount } from '../models/mailAccount';
import { HttpRequestService } from '../../core/http/http-request.service';
import { IQuery } from '../../core/core/query';
import { _response, IDefaultResponse } from '../response/response';
import { apiRoutes } from '../routing/api-routes';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private readonly authService = inject(AuthService);
  private client = inject(HttpRequestService);
  accounts = signal<MailAccount[]>([]);
  currentAccount = signal<MailAccount | null>(null);

  constructor() { 
    this.getData();
  }

  changeCurrentAccount(account: MailAccount | null): void {
    this.currentAccount.set(account);
  }


  getData() {
    if (this.authService.currentUser() == null) return;
    const params: IQuery = { query_: { where: [['user_id', '=', this.authService.currentUser()?.id]] } };

    this.client.get<IDefaultResponse>(apiRoutes.mail_account, params).subscribe({
      next: (result) => {
        this.accounts.set(_response.getResponseData(result));
        this.currentAccount.set(this.accounts().find(a => a.principal == true) || null);

        // console.log(this.currentAccount());
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des mail :', err);
      }
    });

  }
}
