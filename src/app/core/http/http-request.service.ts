import { inject, Injectable } from '@angular/core';
import { apiRoutes } from '../../application/routing/api-routes';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class HttpRequestService {

  private readonly baseUrl = apiRoutes.baseUrl;
  private authService = inject(AuthService);

  constructor(private readonly http: HttpClient) { }

  /** Construit les headers, avec le token Bearer si présent dans le localStorage. */
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    let headers = new HttpHeaders({
      Accept: 'application/json',
    });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  /** Convertit un objet simple en HttpParams (pour les query params d'un GET). */
  private toHttpParams(params?: Record<string, string | number | boolean>): HttpParams {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === undefined) return;

        const isPrimitive = typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';

        httpParams = httpParams.set(key, isPrimitive ? String(value) : JSON.stringify(value));
      });
    }
    return httpParams;
  }

  /**
   * GET — récupère une ressource.
   * @param endpoint chemin relatif à baseUrl, ex: 'messages' ou 'messages/5'
   * @param params query params optionnels, ex: { folder: 'inbox' }
   */
  get<T>(endpoint: string, params?: Record<string, string | number | boolean | any>): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, {
      headers: this.getHeaders(),
      params: this.toHttpParams(params),
    });
  }

  /**
   * POST — crée une ressource.
   * @param endpoint chemin relatif à baseUrl
   * @param body données à envoyer
   */
  post<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers: this.getHeaders(),
    });
  }

  /**
   * UPDATE (PUT) — met à jour une ressource existante.
   * @param endpoint chemin relatif à baseUrl, ex: 'messages/5'
   * @param body données à mettre à jour
   */
  update<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers: this.getHeaders(),
    });
  }

  /**
   * DELETE — supprime une ressource.
   * @param endpoint chemin relatif à baseUrl, ex: 'messages/5'
   */
  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`, {
      headers: this.getHeaders(),
    });
  }

  /**
   * LOAD FILE — upload d'un ou plusieurs fichiers via FormData (multipart).
   * @param endpoint chemin relatif à baseUrl, ex: 'messages/5/attachments'
   * @param files fichiers à envoyer, sous forme { champFormData: File | File[] }
   * @param extraFields champs texte additionnels à inclure dans le FormData (ex: { subject: '...' })
   */
  loadFile<T>(
    endpoint: string,
    files: Record<string, File | File[]>,
    extraFields?: Record<string, string>
  ): Observable<T> {
    const formData = new FormData();

    Object.entries(files).forEach(([fieldName, fileOrFiles]) => {
      if (Array.isArray(fileOrFiles)) {
        fileOrFiles.forEach((file) => formData.append(`${fieldName}[]`, file));
      } else {
        formData.append(fieldName, fileOrFiles);
      }
    });

    if (extraFields) {
      Object.entries(extraFields).forEach(([key, value]) => {
        formData.append(key, value);
      });
    }

    // Ne PAS fixer le Content-Type manuellement : le navigateur doit définir
    // lui-même le boundary multipart/form-data, sinon la requête échoue.
    const token = this.authService.getToken();
    let headers = new HttpHeaders({ Accept: 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, formData, { headers });
  }

  /**
   * DOWNLOAD FILE — récupère un fichier protégé en tant que Blob (pour aperçu ou téléchargement).
   * @param endpoint chemin relatif à baseUrl, ex: 'attachments/5/download'
   */
  downloadFile(endpoint: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/${endpoint}`, {
      headers: this.getHeaders(),
      responseType: 'blob',
    });
  }
}
