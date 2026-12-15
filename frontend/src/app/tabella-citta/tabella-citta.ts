import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Citta {
  nome: string;
  regione: string;
  abitanti: number;
}

@Component({
  selector: 'app-tabella-citta',
  imports: [CommonModule],
  templateUrl: './tabella-citta.html',
  styleUrl: './tabella-citta.css',
})
export class TabellaCittaComponent {
  citta: Citta[] = [
    { nome: 'Milano', regione: 'Lombardia', abitanti: 1354000 },
    { nome: 'Roma', regione: 'Lazio', abitanti: 2748000 },
    { nome: 'Torino', regione: 'Piemonte', abitanti: 841000 },
    { nome: 'Napoli', regione: 'Campania', abitanti: 913000 },
  ];
}