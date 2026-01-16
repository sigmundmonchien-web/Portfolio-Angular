
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Competence, Message, Project, Technology } from '../model/project.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://alberty.bes-webdeveloper-seraing.be/portfoliodynamique/api/api.php'; 

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {

    return this.http.get<Project[]>(`${this.baseUrl}?what=p&_=${Date.now()}`); 
  }

  getCompetences(): Observable<Competence[]> {

    return this.http.get<Competence[]>(`${this.baseUrl}?what=c&_=${Date.now()}`);
  }

  getTechnologies(): Observable<Technology[]> {
    return this.http.get<Technology[]>(`${this.baseUrl}?what=t`);
  }

  sendMessage(data: any): Observable<Message> {
    return this.http.post<Message>(this.baseUrl, data);
  }
}
