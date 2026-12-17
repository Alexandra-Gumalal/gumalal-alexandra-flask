import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatiService, Citta } from '../services/dati-service';

@Component({
  selector: 'app-tabella-citta',
  imports: [FormsModule],
  templateUrl: './tabella-citta.html',
  styleUrl: './tabella-citta.css',
})
export class TabellaCitta {
  private readonly datiService = inject(DatiService);

  readonly citta = signal<Citta[]>([]);
  readonly errore = signal<string | null>(null);
  readonly filtro = signal('');

  readonly cittaFiltrate = computed(() => {
    const testo = this.filtro().trim().toLowerCase();
    return this.citta().filter(
      (c) =>
        c.citta.toLowerCase().includes(testo) ||
        c.regione.toLowerCase().includes(testo)
    );
  });

  constructor() {
    this.datiService.getCitta().subscribe({
      next: (dati) => this.citta.set(dati),
      error: (err) => this.errore.set('Errore nel caricamento: ' + err.message),
    });
  }
}