import { Component } from '@angular/core';
import { ProfiloComponent } from './profilo/profilo';
import { TabellaCittaComponent } from './tabella-citta/tabella-citta';

@Component({
  selector: 'app-root',
  imports: [ProfiloComponent, TabellaCittaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}