import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Profilo, ProfiloService } from '../services/profilo-service';

@Component({
  selector: 'app-profilo',
  imports: [CommonModule, FormsModule],
  templateUrl: './profilo.html',
  styleUrl: './profilo.css',
})
export class ProfiloComponent implements OnInit {
  private profiloService = inject(ProfiloService);

  profilo?: Profilo;
  nomeInput = 'Luca';
  messaggioSaluto = '';
  errore = '';

  ngOnInit(): void {
    this.profiloService.getProfilo().subscribe({
      next: (data) => {
        this.profilo = data;
      },
      error: () => {
        this.errore = 'Impossibile caricare il profilo dal backend Flask.';
      },
    });
  }

  inviaSaluto(): void {
    const nomePulito = this.nomeInput.trim();
    if (!nomePulito) {
      return;
    }

    this.errore = '';
    this.profiloService.getSaluto(nomePulito).subscribe({
      next: (res) => {
        this.messaggioSaluto = res.messaggio;
      },
      error: () => {
        this.errore = 'Impossibile ottenere il saluto dal backend.';
      },
    });
  }
}
