import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Profilo {
  nome: string;
  ruolo: string;
  linguaggi: string[];
}

export interface SalutoResponse {
  messaggio: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProfiloService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;

  getProfilo(): Observable<Profilo> {
    return this.http.get<Profilo>(`${this.baseUrl}/profilo`);
  }

  getSaluto(nome: string): Observable<SalutoResponse> {
    return this.http.get<SalutoResponse>(`${this.baseUrl}/saluto/${encodeURIComponent(nome)}`);
  }
}