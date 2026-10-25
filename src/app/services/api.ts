import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Competence,
  MessageCreated,
  MessagePayload,
  Project,
  Technology,
} from '../model/project.model';

/** Erreur renvoyée par l'API : { error: { status, message, details } } */
export class ApiError extends Error {
  constructor(
    message: string,
    public status = 0, // 0 = serveur injoignable
    public details: string[] = [],
  ) {
    super(message);
  }
}

/**
 * Accès à l'API v1 de Portfolio-MVC.
 * L'API répond { data: ... } : chaque méthode renvoie directement "data".
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  getProjects(): Observable<Project[]> {
    return this.get<Project[]>('/projects');
  }

  getCompetences(): Observable<Competence[]> {
    return this.get<Competence[]>('/competences');
  }

  getTechnologies(): Observable<Technology[]> {
    return this.get<Technology[]>('/technologies');
  }

  sendMessage(payload: MessagePayload): Observable<MessageCreated> {
    return this.http
      .post<{ data: MessageCreated }>(`${this.baseUrl}/messages`, payload)
      .pipe(map((res) => res.data), catchError(this.toApiError));
  }

  private get<T>(path: string): Observable<T> {
    return this.http
      .get<{ data: T }>(this.baseUrl + path)
      .pipe(map((res) => res.data), catchError(this.toApiError));
  }

  private toApiError = (err: HttpErrorResponse) => {
    const body = err.error?.error;
    const message =
      err.status === 0 ? "Impossible de joindre l'API." : (body?.message ?? `Erreur ${err.status}`);
    return throwError(() => new ApiError(message, err.status, body?.details ?? []));
  };
}
