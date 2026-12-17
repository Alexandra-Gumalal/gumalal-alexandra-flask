import { Component, inject, signal } from '@angular/core';
import { ProfiloService, ProfiloUtente } from '../services/profilo-service';

@Component({
  selector: 'app-profilo',
  imports: [],
  templateUrl: './profilo.html',
  styleUrl: './profilo.css',
})
export class Profilo {
  private readonly profiloService = inject(ProfiloService);

  readonly profilo = signal<ProfiloUtente | null>(null);
  readonly errore = signal<string | null>(null);
  readonly saluto = signal('');
  readonly ora = signal('');

  constructor() {
    this.carica();
  }

  carica(): void {
    this.errore.set(null);
    this.profiloService.getProfilo().subscribe({
      next: (dati) => {
        console.log('Ricevuto dal server:', dati);
        this.profilo.set(dati);
      },
      error: (err) => this.errore.set('Il server non risponde: ' + err.message),
    });
  }

  saluta(nome: string): void {
    if (nome.trim() === '') {
      return;
    }
    this.errore.set(null);
    this.profiloService.getSaluto(nome.trim()).subscribe({
      next: (risposta) => this.saluto.set(risposta.messaggio),
      error: (err) => this.errore.set('Il server non risponde: ' + err.message),
    });
  }

  chiediOra(): void {
    this.errore.set(null);
    this.profiloService.getOra().subscribe({
      next: (risposta) => this.ora.set(risposta.ora),
      error: (err) => this.errore.set('Il server non risponde: ' + err.message),
    });
  }
}