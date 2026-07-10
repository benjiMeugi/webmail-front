import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { apiRoutes } from '../application/routing/api-routes';
import { _response, IDefaultResponse, ILoginResponse } from '../application/response/response';
import { Observable, tap } from 'rxjs';
import { appRoutes } from '../application/routing/app-routes';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private router = inject(Router);

  // URL de votre API Laravel (à adapter)
  private apiUrl = apiRoutes.login;

  // Utilisation d'un Signal pour suivre l'état de connexion de manière réactive
  currentUser = signal<ILoginResponse['user'] | null>(null);

  constructor() {
    // Au démarrage de l'application, on vérifie si un utilisateur est déjà stocké
    const savedUser = localStorage.getItem('user_info');
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
  }

  // Méthode de connexion
  login(username: string, password: string): Observable<IDefaultResponse> {
    return this.http.post<IDefaultResponse>(`${this.apiUrl}`, { username, password }).pipe(
      tap(response => {
        if (_response.getToken(response)) {

          // 1. Stocker le token et les infos dans le localStorage
          localStorage.setItem('auth_token', _response.getToken(response));
          localStorage.setItem('user_info', JSON.stringify(_response.getResponseData(response).user));
          localStorage.setItem('token_expires_at', _response.getTokenExpireAt(response));

          // 2. Mettre à jour le signal
          this.currentUser.set((_response.getResponseData(response) as { user: ILoginResponse['user'] }).user);
        } else {
          throw new Error('Token manquant dans la réponse de connexion');
        }
      })
    );
  }

  // Vérifier si l'utilisateur a un token valide stocké
  isLoggedIn(): boolean {
    const token = localStorage.getItem('auth_token');
    const expiresAtRaw = localStorage.getItem('token_expires_at');

    // 1. Vérification rapide de la présence des données
    if (!token || !expiresAtRaw) {
      return false;
    }

    // 2. Normalisation du format de date (Remplace l'espace par 'T' pour garantir la compatibilité cross-browser)
    const formattedDateString = expiresAtRaw.replace(' ', 'T');
    const expirationDate = new Date(formattedDateString);

    return !isNaN(expirationDate.getTime()) && expirationDate > new Date();
  }

  // Récupérer le token pour l'interceptor
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // Déconnexion
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    this.currentUser.set(null);
    this.router.navigate(['/' + appRoutes.login.path]);
  }
}
